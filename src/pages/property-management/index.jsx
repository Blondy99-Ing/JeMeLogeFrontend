import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import PropertyCard from './components/PropertyCard';
import PropertyTable from './components/PropertyTable';
import PropertyFilters from './components/PropertyFilters';
import PropertyForm from './components/PropertyForm';
import StatsModal from './components/StatsModal';

const PropertyManagement = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [showStats, setShowStats] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('publishedDate-desc');

  // Mock properties data
  const [properties, setProperties] = useState([
    {
      id: 1,
      title: "Magnifique appartement 3 pièces centre-ville",
      type: "Appartement",
      price: 1200,
      location: "Paris 15ème",
      address: "123 Rue de la République, 75015 Paris",
      surface: 75,
      rooms: 3,
      bedrooms: 2,
      bathrooms: 1,
      floor: "2ème étage",
      description: `Magnifique appartement de 75m² situé au cœur du 15ème arrondissement.\nComposé de 3 pièces lumineuses avec balcon donnant sur cour arborée.\nCuisine équipée, salle de bain avec baignoire.\nProche métro et commerces.`,
      amenities: ["Balcon", "Ascenseur", "Chauffage", "Fibre optique"],
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
      ],
      status: "Disponible",
      publishedDate: "2024-08-15T10:00:00Z",
      views: 1247,
      availableFrom: "2024-09-01",
      contactPreference: "both"
    },
    {
      id: 2,
      title: "Studio moderne proche métro",
      type: "Studio",
      price: 850,
      location: "Paris 11ème",
      address: "45 Avenue de la République, 75011 Paris",
      surface: 35,
      rooms: 1,
      bedrooms: 0,
      bathrooms: 1,
      floor: "4ème étage",
      description: `Studio moderne de 35m² entièrement rénové.\nCuisinette équipée, salle d'eau avec douche.\nIdéal étudiant ou jeune actif.\nMétro République à 2 minutes.`,
      amenities: ["Ascenseur", "Chauffage", "Meublé", "Fibre optique"],
      images: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop"
      ],
      status: "Loué",
      publishedDate: "2024-07-20T14:30:00Z",
      views: 892,
      availableFrom: "2024-10-01",
      contactPreference: "message"
    },
    {
      id: 3,
      title: "Maison avec jardin - Famille",
      type: "Maison",
      price: 2100,
      location: "Boulogne-Billancourt",
      address: "78 Rue des Jardins, 92100 Boulogne-Billancourt",
      surface: 120,
      rooms: 5,
      bedrooms: 3,
      bathrooms: 2,
      floor: "Rez-de-chaussée + étage",
      description: `Belle maison familiale de 120m² avec jardin de 200m².\n3 chambres, 2 salles de bain, cuisine ouverte sur salon.\nGarage et cave inclus.\nQuartier résidentiel calme.`,
      amenities: ["Jardin", "Garage", "Cave", "Chauffage", "Cheminée"],
      images: [
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&h=600&fit=crop"
      ],
      status: "En attente",
      publishedDate: "2024-08-28T09:15:00Z",
      views: 634,
      availableFrom: "2024-09-15",
      contactPreference: "phone"
    },
    {
      id: 4,
      title: "Loft industriel - Artiste",
      type: "Loft",
      price: 1800,
      location: "Paris 19ème",
      address: "12 Rue des Artistes, 75019 Paris",
      surface: 95,
      rooms: 2,
      bedrooms: 1,
      bathrooms: 1,
      floor: "1er étage",
      description: `Superbe loft industriel de 95m² avec poutres apparentes.\nGrand espace de vie, mezzanine, verrière.\nIdéal pour artiste ou profession libérale.\nQuartier en pleine mutation.`,
      amenities: ["Terrasse", "Chauffage", "Fibre optique", "Sécurité"],
      images: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
      ],
      status: "Disponible",
      publishedDate: "2024-09-01T16:45:00Z",
      views: 423,
      availableFrom: "2024-09-10",
      contactPreference: "both"
    }
  ]);

  // Filter and sort properties
  const filteredProperties = properties?.filter(property => {
    const matchesSearch = !searchQuery || 
      property?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      property?.location?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || property?.status === statusFilter;
    const matchesType = typeFilter === 'all' || property?.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const sortedProperties = [...filteredProperties]?.sort((a, b) => {
    const [field, direction] = sortBy?.split('-');
    let aValue = a?.[field];
    let bValue = b?.[field];

    if (field === 'publishedDate') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    if (direction === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const handleAddProperty = () => {
    setEditingProperty(null);
    setShowForm(true);
  };

  const handleEditProperty = (propertyId) => {
    const property = properties?.find(p => p?.id === propertyId);
    setEditingProperty(property);
    setShowForm(true);
  };

  const handleSaveProperty = (propertyData) => {
    if (editingProperty) {
      // Update existing property
      setProperties(prev => prev?.map(p => 
        p?.id === editingProperty?.id ? propertyData : p
      ));
    } else {
      // Add new property
      setProperties(prev => [...prev, propertyData]);
    }
    setShowForm(false);
    setEditingProperty(null);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProperty(null);
  };

  const handleShowStats = (propertyId) => {
    const property = properties?.find(p => p?.id === propertyId);
    setSelectedProperty(property);
    setShowStats(true);
  };

  const handleManageProperty = (propertyId) => {
    navigate(`/property-details/${propertyId}?manage=true`);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setTypeFilter('all');
    setSortBy('publishedDate-desc');
  };

  const breadcrumbItems = [
    { label: 'Accueil', path: '/property-search', icon: 'Home' },
    { label: 'Tableau de Bord', path: '/user-dashboard', icon: 'LayoutDashboard' },
    { label: 'Mes Biens', path: '/property-management', icon: 'Building2' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <Breadcrumb items={breadcrumbItems} />
          
          {!showForm ? (
            <>
              {/* Page Header */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                <div>
                  <h1 className="font-heading font-bold text-3xl text-foreground mb-2">
                    Mes Biens
                  </h1>
                  <p className="text-muted-foreground">
                    Gérez vos propriétés et suivez leurs performances
                  </p>
                </div>
                
                <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-muted rounded-lg p-1">
                    <Button
                      variant={viewMode === 'table' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('table')}
                      iconName="Table"
                      iconSize={16}
                      className="px-3"
                    />
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                      iconName="Grid3X3"
                      iconSize={16}
                      className="px-3"
                    />
                  </div>
                  
                  <Button
                    variant="default"
                    onClick={handleAddProperty}
                    iconName="Plus"
                    iconPosition="left"
                    className="whitespace-nowrap"
                  >
                    Ajouter un bien
                  </Button>
                </div>
              </div>

              {/* Stats Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name="Building2" size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-card-foreground">{properties?.length}</p>
                      <p className="text-sm text-muted-foreground">Biens total</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                      <Icon name="CheckCircle" size={20} className="text-success" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-card-foreground">
                        {properties?.filter(p => p?.status === 'Disponible')?.length}
                      </p>
                      <p className="text-sm text-muted-foreground">Disponibles</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
                      <Icon name="XCircle" size={20} className="text-error" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-card-foreground">
                        {properties?.filter(p => p?.status === 'Loué')?.length}
                      </p>
                      <p className="text-sm text-muted-foreground">Loués</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Icon name="Eye" size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-card-foreground">
                        {new Intl.NumberFormat('fr-FR')?.format(
                          properties?.reduce((sum, p) => sum + p?.views, 0)
                        )}
                      </p>
                      <p className="text-sm text-muted-foreground">Vues totales</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Filters */}
              <PropertyFilters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                typeFilter={typeFilter}
                setTypeFilter={setTypeFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onClearFilters={handleClearFilters}
              />

              {/* Properties Display */}
              {sortedProperties?.length === 0 ? (
                <div className="bg-card border border-border rounded-lg p-12 text-center shadow-subtle">
                  <Icon name="Building2" size={48} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-heading font-semibold text-lg text-card-foreground mb-2">
                    {properties?.length === 0 ? 'Aucun bien publié' : 'Aucun bien trouvé'}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {properties?.length === 0 
                      ? 'Commencez par ajouter votre premier bien immobilier' :'Essayez de modifier vos critères de recherche'
                    }
                  </p>
                  {properties?.length === 0 && (
                    <Button
                      variant="default"
                      onClick={handleAddProperty}
                      iconName="Plus"
                      iconPosition="left"
                    >
                      Ajouter mon premier bien
                    </Button>
                  )}
                </div>
              ) : (
                <>
                  {viewMode === 'table' ? (
                    <PropertyTable
                      properties={sortedProperties}
                      onEdit={handleEditProperty}
                      onStats={handleShowStats}
                      onManage={handleManageProperty}
                    />
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {sortedProperties?.map((property) => (
                        <PropertyCard
                          key={property?.id}
                          property={property}
                          onEdit={handleEditProperty}
                          onStats={handleShowStats}
                          onManage={handleManageProperty}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          ) : (
            /* Property Form */
            (<PropertyForm
              property={editingProperty}
              onSave={handleSaveProperty}
              onCancel={handleCancelForm}
            />)
          )}
        </div>
      </main>
      {/* Stats Modal */}
      {showStats && (
        <StatsModal
          property={selectedProperty}
          onClose={() => {
            setShowStats(false);
            setSelectedProperty(null);
          }}
        />
      )}
    </div>
  );
};

export default PropertyManagement;