import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import FilterPanel from './components/FilterPanel';
import SearchHeader from './components/SearchHeader';
import PropertyGrid from './components/PropertyGrid';

import Button from '../../components/ui/Button';

const PropertySearch = () => {
  const [filters, setFilters] = useState({
    location: '',
    budget: { min: 500, max: 2000 },
    housingTypes: [],
    rooms: 0,
    surface: { min: 0, max: 200 },
    amenities: [],
    coordinates: null
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState([1, 5, 8]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Mock properties data
  const [allProperties] = useState([
    {
      id: 1,
      title: "Appartement moderne 3 pièces - République",
      type: "appartement",
      price: 1850,
      location: "Paris 11ème arrondissement",
      rooms: 3,
      surface: 75,
      floor: 4,
      description: `Magnifique appartement de 3 pièces entièrement rénové dans le quartier République. Lumineux et calme, il dispose d'une cuisine équipée moderne, d'un salon spacieux et de deux chambres confortables.\n\nIdéalement situé à proximité des transports et commerces.`,
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560449752-2dd9b55c4d3b?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800&h=600&fit=crop"
      ],
      amenities: ["Parking", "Balcon", "Ascenseur", "Meublé"],
      landlord: {
        name: "Sophie Martin",
        phone: "+33 6 12 34 56 78",
        email: "sophie.martin@email.com"
      },
      postedDate: "Il y a 2 jours",
      coordinates: { lat: 48.8566, lng: 2.3522 }
    },
    {
      id: 2,
      title: "Studio cosy - Quartier Latin",
      type: "studio",
      price: 950,
      location: "Paris 5ème arrondissement",
      rooms: 1,
      surface: 25,
      floor: 2,
      description: `Charmant studio dans le cœur historique du Quartier Latin. Parfait pour un étudiant ou jeune professionnel.\n\nCuisinette équipée, salle de bain avec douche, et nombreux rangements optimisés.`,
      images: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?w=800&h=600&fit=crop"
      ],
      amenities: ["Meublé", "Internet inclus"],
      landlord: {
        name: "Pierre Dubois",
        phone: "+33 6 23 45 67 89",
        email: "pierre.dubois@email.com"
      },
      postedDate: "Il y a 1 jour",
      coordinates: { lat: 48.8499, lng: 2.3447 }
    },
    {
      id: 3,
      title: "Maison avec jardin - Vincennes",
      type: "maison",
      price: 2800,
      location: "Vincennes",
      rooms: 5,
      surface: 120,
      floor: null,
      description: `Belle maison familiale avec jardin privatif à Vincennes. 4 chambres, 2 salles de bain, cuisine ouverte sur séjour.\n\nJardin de 200m² avec terrasse, garage et cave. Proche RER A et commerces.`,
      images: [
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop"
      ],
      amenities: ["Jardin", "Parking", "Cave", "Terrasse"],
      landlord: {
        name: "Marie Leroy",
        phone: "+33 6 34 56 78 90",
        email: "marie.leroy@email.com"
      },
      postedDate: "Il y a 3 jours",
      coordinates: { lat: 48.8467, lng: 2.4379 }
    },
    {
      id: 4,
      title: "Colocation 4 chambres - Belleville",
      type: "colocation",
      price: 750,
      location: "Paris 20ème arrondissement",
      rooms: 4,
      surface: 90,
      floor: 3,
      description: `Colocation dans un appartement spacieux et lumineux à Belleville. Chambre meublée dans un 4 pièces partagé avec 3 autres colocataires.\n\nCuisine équipée, salon commun, 2 salles de bain. Ambiance conviviale garantie !`,
      images: [
        "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
      ],
      amenities: ["Meublé", "Internet inclus", "Lave-linge"],
      landlord: {
        name: "Thomas Chen",
        phone: "+33 6 45 67 89 01",
        email: "thomas.chen@email.com"
      },
      postedDate: "Il y a 1 semaine",
      coordinates: { lat: 48.8722, lng: 2.3844 }
    },
    {
      id: 5,
      title: "Appartement 2 pièces - Marais",
      type: "appartement",
      price: 1650,
      location: "Paris 4ème arrondissement",
      rooms: 2,
      surface: 45,
      floor: 1,
      description: `Charmant 2 pièces dans le Marais historique. Poutres apparentes, parquet ancien, cuisine équipée moderne.\n\nÀ deux pas de la Place des Vosges et des meilleurs restaurants du quartier.`,
      images: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&h=600&fit=crop"
      ],
      amenities: ["Caractère", "Centre historique"],
      landlord: {
        name: "Isabelle Moreau",
        phone: "+33 6 56 78 90 12",
        email: "isabelle.moreau@email.com"
      },
      postedDate: "Il y a 4 jours",
      coordinates: { lat: 48.8566, lng: 2.3522 }
    },
    {
      id: 6,
      title: "Studio étudiant - Cité Universitaire",
      type: "studio",
      price: 680,
      location: "Paris 14ème arrondissement",
      rooms: 1,
      surface: 18,
      floor: 5,
      description: `Studio parfait pour étudiant près de la Cité Universitaire. Compact mais fonctionnel avec tout le nécessaire.\n\nRER B à proximité, accès direct aux universités du sud de Paris.`,
      images: [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
      ],
      amenities: ["Meublé", "Proche transports"],
      landlord: {
        name: "Jean-Luc Petit",
        phone: "+33 6 67 89 01 23",
        email: "jeanluc.petit@email.com"
      },
      postedDate: "Il y a 5 jours",
      coordinates: { lat: 48.8209, lng: 2.3387 }
    },
    {
      id: 7,
      title: "Appartement familial 4 pièces - Neuilly",
      type: "appartement",
      price: 3200,
      location: "Neuilly-sur-Seine",
      rooms: 4,
      surface: 95,
      floor: 6,
      description: `Superbe appartement familial à Neuilly-sur-Seine. 3 chambres, double séjour, cuisine équipée haut de gamme.\n\nImmeuble standing avec gardien, proche métro et écoles réputées.`,
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560449752-2dd9b55c4d3b?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800&h=600&fit=crop"
      ],
      amenities: ["Ascenseur", "Gardien", "Balcon", "Parking"],
      landlord: {
        name: "Catherine Blanc",
        phone: "+33 6 78 90 12 34",
        email: "catherine.blanc@email.com"
      },
      postedDate: "Il y a 6 jours",
      coordinates: { lat: 48.8846, lng: 2.2676 }
    },
    {
      id: 8,
      title: "Loft industriel - Bastille",
      type: "appartement",
      price: 2200,
      location: "Paris 11ème arrondissement",
      rooms: 2,
      surface: 80,
      floor: 2,
      description: `Magnifique loft industriel près de Bastille. Plafonds hauts, verrière, espace ouvert avec mezzanine.\n\nCaractère unique dans un ancien atelier d'artiste rénové avec goût.`,
      images: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&h=600&fit=crop"
      ],
      amenities: ["Caractère", "Verrière", "Mezzanine"],
      landlord: {
        name: "Antoine Rousseau",
        phone: "+33 6 89 01 23 45",
        email: "antoine.rousseau@email.com"
      },
      postedDate: "Il y a 1 semaine",
      coordinates: { lat: 48.8534, lng: 2.3688 }
    }
  ]);

  const [filteredProperties, setFilteredProperties] = useState(allProperties);
  const [displayedProperties, setDisplayedProperties] = useState([]);

  // Filter properties based on current filters
  useEffect(() => {
    let filtered = [...allProperties];

    // Location filter
    if (filters?.location) {
      filtered = filtered?.filter(property =>
        property?.location?.toLowerCase()?.includes(filters?.location?.toLowerCase()) ||
        property?.title?.toLowerCase()?.includes(filters?.location?.toLowerCase())
      );
    }

    // Search query filter
    if (searchQuery) {
      filtered = filtered?.filter(property =>
        property?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        property?.location?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        property?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Budget filter
    filtered = filtered?.filter(property =>
      property?.price >= filters?.budget?.min && property?.price <= filters?.budget?.max
    );

    // Housing type filter
    if (filters?.housingTypes?.length > 0) {
      filtered = filtered?.filter(property =>
        filters?.housingTypes?.includes(property?.type)
      );
    }

    // Rooms filter
    if (filters?.rooms > 0) {
      filtered = filtered?.filter(property =>
        property?.rooms >= filters?.rooms
      );
    }

    // Surface filter
    if (filters?.surface?.min > 0 || filters?.surface?.max < 200) {
      filtered = filtered?.filter(property =>
        property?.surface >= filters?.surface?.min && property?.surface <= filters?.surface?.max
      );
    }

    // Amenities filter
    if (filters?.amenities?.length > 0) {
      filtered = filtered?.filter(property =>
        filters?.amenities?.every(amenity =>
          property?.amenities?.some(propAmenity =>
            propAmenity?.toLowerCase()?.includes(amenity?.toLowerCase())
          )
        )
      );
    }

    // Sort properties
    switch (sortBy) {
      case 'price_asc':
        filtered?.sort((a, b) => a?.price - b?.price);
        break;
      case 'price_desc':
        filtered?.sort((a, b) => b?.price - a?.price);
        break;
      case 'date_desc':
        // Mock sorting by date (newest first)
        filtered?.sort((a, b) => a?.id - b?.id);
        break;
      case 'surface_desc':
        filtered?.sort((a, b) => b?.surface - a?.surface);
        break;
      default:
        // Relevance - keep original order
        break;
    }

    setFilteredProperties(filtered);
    setCurrentPage(1);
  }, [filters, searchQuery, sortBy, allProperties]);

  // Handle pagination
  useEffect(() => {
    const itemsPerPage = 9;
    const startIndex = 0;
    const endIndex = currentPage * itemsPerPage;
    const newDisplayed = filteredProperties?.slice(startIndex, endIndex);
    
    setDisplayedProperties(newDisplayed);
    setHasMore(endIndex < filteredProperties?.length);
  }, [filteredProperties, currentPage]);

  const handleFiltersChange = (newFilters) => {
    setIsLoading(true);
    setFilters(newFilters);
    
    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  const handleSearchChange = (query) => {
    setIsLoading(true);
    setSearchQuery(query);
    
    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  const handleToggleFilters = () => {
    setIsFilterPanelOpen(!isFilterPanelOpen);
  };

  const handleToggleFavorite = (propertyId) => {
    setFavorites(prev =>
      prev?.includes(propertyId)
        ? prev?.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handleLoadMore = () => {
    setIsLoading(true);
    setCurrentPage(prev => prev + 1);
    
    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex h-[calc(100vh-4rem)]">
            {/* Desktop Filter Panel */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <FilterPanel
                filters={filters}
                onFiltersChange={handleFiltersChange}
                isVisible={true}
                onClose={() => {}}
              />
            </div>

            {/* Mobile Filter Panel Overlay */}
            {isFilterPanelOpen && (
              <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={handleToggleFilters}>
                <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[90vw]" onClick={(e) => e?.stopPropagation()}>
                  <FilterPanel
                    filters={filters}
                    onFiltersChange={handleFiltersChange}
                    isVisible={isFilterPanelOpen}
                    onClose={handleToggleFilters}
                    className="h-full"
                  />
                </div>
              </div>
            )}

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Search Header */}
              <SearchHeader
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                resultsCount={filteredProperties?.length}
                sortBy={sortBy}
                onSortChange={handleSortChange}
                viewMode={viewMode}
                onViewModeChange={handleViewModeChange}
                onToggleFilters={handleToggleFilters}
                isLoading={isLoading}
              />

              {/* Breadcrumb */}
              <div className="px-4 lg:px-6 pt-4">
                <Breadcrumb />
              </div>

              {/* Results */}
              <div className="flex-1 overflow-y-auto px-4 lg:px-6 pb-6">
                <PropertyGrid
                  properties={displayedProperties}
                  viewMode={viewMode}
                  isLoading={isLoading}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                  onLoadMore={handleLoadMore}
                  hasMore={hasMore}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Floating Action Button for Mobile Filters */}
      <div className="lg:hidden fixed bottom-6 right-6 z-40">
        <Button
          variant="default"
          size="lg"
          onClick={handleToggleFilters}
          className="rounded-full shadow-elevated"
          iconName="SlidersHorizontal"
          iconPosition="left"
        >
          Filtres
          {(filters?.housingTypes?.length > 0 || filters?.amenities?.length > 0 || filters?.location) && (
            <span className="ml-2 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
              !
            </span>
          )}
        </Button>
      </div>
    </div>
  );
};

export default PropertySearch;