import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import PropertyImageGallery from './components/PropertyImageGallery';
import PropertyInfo from './components/PropertyInfo';
import PropertyAmenities from './components/PropertyAmenities';
import PropertyLocation from './components/PropertyLocation';
import LandlordContact from './components/LandlordContact';
import MessagingPanel from './components/MessagingPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const PropertyDetails = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const propertyId = searchParams?.get('id') || '1';
  
  const [property, setProperty] = useState(null);
  const [landlord, setLandlord] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isMessagingOpen, setIsMessagingOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Mock property data
  const mockProperty = {
    id: propertyId,
    title: "Appartement 3 pièces lumineux avec balcon",
    address: "15 Rue de la République, 75003 Paris",
    neighborhood: "République",
    coordinates: {
      lat: 48.8675,
      lng: 2.3634
    },
    price: 1200,
    charges: 150,
    deposit: 2400,
    surface: 65,
    bedrooms: 2,
    bathrooms: 1,
    type: "Appartement",
    floor: "3ème étage",
    elevator: true,
    furnished: false,
    petsAllowed: true,
    availableFrom: "01/10/2025",
    status: "available",
    verified: true,
    description: `Magnifique appartement de 3 pièces situé dans le quartier dynamique de République. Cet appartement lumineux offre un cadre de vie idéal avec ses grandes fenêtres donnant sur une cour calme.

L'appartement se compose d'un salon spacieux avec accès au balcon, d'une cuisine équipée ouverte, de deux chambres confortables et d'une salle de bain moderne avec douche italienne.

Idéalement situé à proximité des transports en commun (métro République à 5 minutes à pied), des commerces et des restaurants. Le quartier offre un excellent équilibre entre animation urbaine et tranquillité résidentielle.

Parfait pour un couple ou une colocation. Visite possible dès maintenant sur rendez-vous.`,
    images: [
      {
        url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        alt: "Salon principal"
      },
      {
        url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2058&q=80",
        alt: "Cuisine équipée"
      },
      {
        url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        alt: "Chambre principale"
      },
      {
        url: "https://images.unsplash.com/photo-1571508601891-ca5e7a713859?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        alt: "Salle de bain"
      },
      {
        url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        alt: "Balcon avec vue"
      }
    ],
    amenities: [
      "WiFi",
      "Balcon",
      "Chauffage",
      "Interphone",
      "Digicode",
      "Parking",
      "Cave"
    ]
  };

  const mockLandlord = {
    id: "landlord-1",
    name: "Sophie Martin",
    title: "Propriétaire particulier",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
    verified: true,
    phone: "0123456789",
    email: "sophie.martin@email.com",
    responseTime: "fast",
    propertiesCount: 3,
    rating: 4.8,
    reviewsCount: 12,
    memberSince: "janvier 2022"
  };

  useEffect(() => {
    // Simulate API call
    const loadPropertyData = async () => {
      setIsLoading(true);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProperty(mockProperty);
      setLandlord(mockLandlord);
      setIsLoading(false);
    };

    loadPropertyData();
  }, [propertyId]);

  const handleContactClick = () => {
    setIsMessagingOpen(true);
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
    // Here you would typically make an API call to update favorites
  };

  const handleBackToSearch = () => {
    navigate('/property-search');
  };

  const breadcrumbItems = [
    { label: 'Accueil', path: '/property-search', icon: 'Home' },
    { label: 'Recherche', path: '/property-search', icon: 'Search' },
    { label: 'Détails du bien', path: '/property-details', icon: 'Building' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
            <div className="animate-pulse space-y-8">
              <div className="h-8 bg-muted rounded w-1/3"></div>
              <div className="h-96 bg-muted rounded-lg"></div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div className="h-32 bg-muted rounded"></div>
                  <div className="h-48 bg-muted rounded"></div>
                </div>
                <div className="h-96 bg-muted rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
            <div className="text-center py-16">
              <Icon name="AlertCircle" size={64} className="text-muted-foreground mx-auto mb-4" />
              <h1 className="font-heading font-bold text-2xl text-foreground mb-2">
                Bien introuvable
              </h1>
              <p className="font-body text-muted-foreground mb-6">
                Le bien que vous recherchez n'existe pas ou n'est plus disponible.
              </p>
              <Button onClick={handleBackToSearch} iconName="ArrowLeft" iconPosition="left">
                Retour à la recherche
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          {/* Breadcrumb */}
          <Breadcrumb items={breadcrumbItems} />

          {/* Back Button */}
          <div className="mb-6">
            <Button
              variant="ghost"
              onClick={handleBackToSearch}
              iconName="ArrowLeft"
              iconPosition="left"
              className="text-muted-foreground hover:text-foreground"
            >
              Retour aux résultats
            </Button>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Property Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <PropertyImageGallery 
                images={property?.images} 
                propertyTitle={property?.title} 
              />

              {/* Property Information */}
              <PropertyInfo property={property} />

              {/* Amenities */}
              <PropertyAmenities amenities={property?.amenities} />

              {/* Location */}
              <PropertyLocation property={property} />
            </div>

            {/* Right Column - Landlord Contact */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <LandlordContact
                  landlord={landlord}
                  onContactClick={handleContactClick}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={isFavorite}
                />
              </div>
            </div>
          </div>

          {/* Mobile Contact Bar */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 shadow-elevated">
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={handleToggleFavorite}
                iconName="Heart"
                iconPosition="left"
                className={`flex-1 ${isFavorite ? 'text-error border-error' : ''}`}
              >
                {isFavorite ? 'Retiré' : 'Favoris'}
              </Button>
              <Button
                variant="default"
                onClick={handleContactClick}
                iconName="MessageCircle"
                iconPosition="left"
                className="flex-1"
              >
                Contacter
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Messaging Panel */}
      <MessagingPanel
        isOpen={isMessagingOpen}
        onClose={() => setIsMessagingOpen(false)}
        landlord={landlord}
        property={property}
      />
    </div>
  );
};

export default PropertyDetails;