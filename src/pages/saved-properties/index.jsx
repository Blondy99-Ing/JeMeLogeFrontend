import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import PropertyCard from './components/PropertyCard';
import FilterSortBar from './components/FilterSortBar';
import BulkActionsBar from './components/BulkActionsBar';
import ComparisonModal from './components/ComparisonModal';
import EmptyState from './components/EmptyState';

const SavedProperties = () => {
  const [savedProperties, setSavedProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [selectedProperties, setSelectedProperties] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const [comparisonProperties, setComparisonProperties] = useState([]);
  const [showComparisonModal, setShowComparisonModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('savedDate');
  const [filters, setFilters] = useState({
    type: 'all',
    priceRange: { min: '', max: '' }
  });
  const [loading, setLoading] = useState(true);

  // Mock saved properties data
  const mockSavedProperties = [
    {
      id: 1,
      title: "Appartement moderne 3 pièces - Centre ville",
      price: 1200,
      location: "Lyon 2ème, Rhône",
      surface: 75,
      rooms: 3,
      type: "apartment",
      furnished: true,
      parking: true,
      balcony: true,
      elevator: true,
      charges: 150,
      deposit: 2400,
      status: "available",
      priceChange: null,
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800&h=600&fit=crop"
      ],
      savedDate: "2025-01-02T10:30:00Z",
      note: "Très bien situé, proche des transports. À visiter rapidement !"
    },
    {
      id: 2,
      title: "Studio meublé - Quartier étudiant",
      price: 650,
      location: "Lyon 7ème, Rhône",
      surface: 25,
      rooms: 1,
      type: "studio",
      furnished: true,
      parking: false,
      balcony: false,
      elevator: false,
      charges: 80,
      deposit: 650,
      status: "price_changed",
      priceChange: -50,
      images: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop"
      ],
      savedDate: "2025-01-01T15:45:00Z",
      note: null
    },
    {
      id: 3,
      title: "Maison avec jardin - Banlieue calme",
      price: 1800,
      location: "Villeurbanne, Rhône",
      surface: 120,
      rooms: 5,
      type: "house",
      furnished: false,
      parking: true,
      balcony: false,
      elevator: false,
      charges: 200,
      deposit: 3600,
      status: "available",
      priceChange: null,
      images: [
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop"
      ],
      savedDate: "2024-12-30T09:15:00Z",
      note: "Parfait pour une famille, jardin spacieux"
    },
    {
      id: 4,
      title: "Loft industriel - Zone créative",
      price: 1500,
      location: "Lyon 1er, Rhône",
      surface: 90,
      rooms: 2,
      type: "loft",
      furnished: false,
      parking: true,
      balcony: true,
      elevator: true,
      charges: 120,
      deposit: 3000,
      status: "rented",
      priceChange: null,
      images: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
      ],
      savedDate: "2024-12-28T14:20:00Z",
      note: "Style unique, malheureusement déjà loué"
    },
    {
      id: 5,
      title: "Chambre en colocation - Résidence étudiante",
      price: 450,
      location: "Lyon 3ème, Rhône",
      surface: 15,
      rooms: 1,
      type: "room",
      furnished: true,
      parking: false,
      balcony: false,
      elevator: true,
      charges: 50,
      deposit: 450,
      status: "available",
      priceChange: null,
      images: [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
      ],
      savedDate: "2024-12-25T11:00:00Z",
      note: null
    },
    {
      id: 6,
      title: "Appartement rénové 2 pièces - Proche métro",
      price: 950,
      location: "Lyon 6ème, Rhône",
      surface: 55,
      rooms: 2,
      type: "apartment",
      furnished: false,
      parking: false,
      balcony: true,
      elevator: true,
      charges: 100,
      deposit: 1900,
      status: "price_changed",
      priceChange: 50,
      images: [
        "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&h=600&fit=crop"
      ],
      savedDate: "2024-12-20T16:30:00Z",
      note: "Prix augmenté mais toujours intéressant"
    }
  ];

  // Initialize data
  useEffect(() => {
    const loadSavedProperties = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSavedProperties(mockSavedProperties);
      setFilteredProperties(mockSavedProperties);
      setLoading(false);
    };

    loadSavedProperties();
  }, []);

  // Filter and sort properties
  const processedProperties = useMemo(() => {
    let result = [...savedProperties];

    // Apply search filter
    if (searchQuery?.trim()) {
      const query = searchQuery?.toLowerCase();
      result = result?.filter(property =>
        property?.title?.toLowerCase()?.includes(query) ||
        property?.location?.toLowerCase()?.includes(query) ||
        (property?.note && property?.note?.toLowerCase()?.includes(query))
      );
    }

    // Apply type filter
    if (filters?.type !== 'all') {
      result = result?.filter(property => property?.type === filters?.type);
    }

    // Apply price range filter
    if (filters?.priceRange?.min) {
      result = result?.filter(property => property?.price >= parseInt(filters?.priceRange?.min));
    }
    if (filters?.priceRange?.max) {
      result = result?.filter(property => property?.price <= parseInt(filters?.priceRange?.max));
    }

    // Apply sorting
    result?.sort((a, b) => {
      switch (sortBy) {
        case 'savedDate':
          return new Date(b.savedDate) - new Date(a.savedDate);
        case 'savedDate_asc':
          return new Date(a.savedDate) - new Date(b.savedDate);
        case 'price_asc':
          return a?.price - b?.price;
        case 'price_desc':
          return b?.price - a?.price;
        case 'location':
          return a?.location?.localeCompare(b?.location);
        case 'surface_desc':
          return b?.surface - a?.surface;
        case 'surface_asc':
          return a?.surface - b?.surface;
        default:
          return 0;
      }
    });

    return result;
  }, [savedProperties, searchQuery, filters, sortBy]);

  // Update filtered properties when processing changes
  useEffect(() => {
    setFilteredProperties(processedProperties);
  }, [processedProperties]);

  const handleRemoveProperty = async (propertyId) => {
    setSavedProperties(prev => prev?.filter(p => p?.id !== propertyId));
    setSelectedProperties(prev => prev?.filter(id => id !== propertyId));
    setComparisonProperties(prev => prev?.filter(p => p?.id !== propertyId));
  };

  const handleToggleCompare = (propertyId) => {
    if (selectedProperties?.includes(propertyId)) {
      setSelectedProperties(prev => prev?.filter(id => id !== propertyId));
      setComparisonProperties(prev => prev?.filter(p => p?.id !== propertyId));
    } else {
      if (selectedProperties?.length < 4) { // Limit to 4 properties for comparison
        setSelectedProperties(prev => [...prev, propertyId]);
        const property = savedProperties?.find(p => p?.id === propertyId);
        if (property) {
          setComparisonProperties(prev => [...prev, property]);
        }
      }
    }
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleToggleComparison = () => {
    setShowComparison(!showComparison);
    if (!showComparison) {
      setSelectedProperties([]);
      setComparisonProperties([]);
    }
  };

  const handleCompareSelected = () => {
    if (comparisonProperties?.length >= 2) {
      setShowComparisonModal(true);
    }
  };

  const handleRemoveSelected = async () => {
    setSavedProperties(prev => prev?.filter(p => !selectedProperties?.includes(p?.id)));
    setSelectedProperties([]);
    setComparisonProperties([]);
  };

  const handleExportSelected = () => {
    const selectedData = savedProperties?.filter(p => selectedProperties?.includes(p?.id));
    const dataStr = JSON.stringify(selectedData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `mes-favoris-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement?.setAttribute('href', dataUri);
    linkElement?.setAttribute('download', exportFileDefaultName);
    linkElement?.click();
  };

  const handleSelectAll = () => {
    const allIds = filteredProperties?.map(p => p?.id);
    setSelectedProperties(allIds);
    setComparisonProperties(filteredProperties);
  };

  const handleClearSelection = () => {
    setSelectedProperties([]);
    setComparisonProperties([]);
  };

  const clearFilters = () => {
    setFilters({ type: 'all', priceRange: { min: '', max: '' } });
    setSearchQuery('');
  };

  const hasActiveFilters = filters?.type !== 'all' || 
                          filters?.priceRange?.min || 
                          filters?.priceRange?.max || 
                          searchQuery?.trim();

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-64 mb-6"></div>
              <div className="h-20 bg-muted rounded mb-6"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)]?.map((_, i) => (
                  <div key={i} className="h-80 bg-muted rounded-lg"></div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <Breadcrumb />
          
          <div className="mb-8">
            <h1 className="font-heading font-bold text-3xl text-foreground mb-2">
              Mes Biens Sauvegardés
            </h1>
            <p className="font-body text-muted-foreground">
              Gérez vos propriétés favorites et comparez-les facilement
            </p>
          </div>

          <FilterSortBar
            onSortChange={handleSortChange}
            onFilterChange={handleFilterChange}
            onSearchChange={handleSearchChange}
            totalProperties={savedProperties?.length}
            selectedCount={selectedProperties?.length}
            onToggleComparison={handleToggleComparison}
            showComparison={showComparison}
          />

          {filteredProperties?.length === 0 ? (
            <EmptyState 
              hasFilters={hasActiveFilters}
              onClearFilters={clearFilters}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
              {filteredProperties?.map((property) => (
                <PropertyCard
                  key={property?.id}
                  property={property}
                  onRemove={handleRemoveProperty}
                  onToggleCompare={handleToggleCompare}
                  isSelected={selectedProperties?.includes(property?.id)}
                  showComparison={showComparison}
                />
              ))}
            </div>
          )}

          <BulkActionsBar
            selectedCount={selectedProperties?.length}
            onCompareSelected={handleCompareSelected}
            onRemoveSelected={handleRemoveSelected}
            onExportSelected={handleExportSelected}
            onSelectAll={handleSelectAll}
            onClearSelection={handleClearSelection}
            totalProperties={filteredProperties?.length}
          />

          {showComparisonModal && (
            <ComparisonModal
              properties={comparisonProperties}
              onClose={() => setShowComparisonModal(false)}
              onRemoveFromComparison={(propertyId) => {
                setComparisonProperties(prev => prev?.filter(p => p?.id !== propertyId));
                setSelectedProperties(prev => prev?.filter(id => id !== propertyId));
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default SavedProperties;