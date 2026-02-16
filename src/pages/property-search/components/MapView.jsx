import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import PropertyCard from './PropertyCard';

const MapView = ({ properties, favorites, onToggleFavorite }) => {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [mapCenter, setMapCenter] = useState({ lat: 48.8566, lng: 2.3522 }); // Paris center

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0
    })?.format(price);
  };

  const handleMarkerClick = (property) => {
    setSelectedProperty(property);
  };

  const handleClosePopup = () => {
    setSelectedProperty(null);
  };

  // Mock property coordinates for demonstration
  const propertiesWithCoords = properties?.map((property, index) => ({
    ...property,
    coordinates: {
      lat: mapCenter?.lat + (Math.random() - 0.5) * 0.1,
      lng: mapCenter?.lng + (Math.random() - 0.5) * 0.1
    }
  }));

  return (
    <div className="relative h-[600px] bg-muted rounded-lg overflow-hidden">
      {/* Google Maps Iframe */}
      <iframe
        width="100%"
        height="100%"
        loading="lazy"
        title="Carte des biens immobiliers"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${mapCenter?.lat},${mapCenter?.lng}&z=12&output=embed`}
        className="border-0"
      />
      {/* Map Controls */}
      <div className="absolute top-4 left-4 bg-card border border-border rounded-lg shadow-elevated p-2">
        <div className="flex flex-col space-y-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              // Zoom in functionality would go here
              console.log('Zoom in');
            }}
            title="Zoomer"
          >
            <Icon name="Plus" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              // Zoom out functionality would go here
              console.log('Zoom out');
            }}
            title="Dézoomer"
          >
            <Icon name="Minus" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              // Center map functionality would go here
              console.log('Center map');
            }}
            title="Centrer la carte"
          >
            <Icon name="Crosshair" size={16} />
          </Button>
        </div>
      </div>
      {/* Property Markers Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {propertiesWithCoords?.map((property) => {
          // Calculate position based on map bounds (simplified)
          const x = ((property?.coordinates?.lng - (mapCenter?.lng - 0.05)) / 0.1) * 100;
          const y = (((mapCenter?.lat + 0.05) - property?.coordinates?.lat) / 0.1) * 100;
          
          if (x < 0 || x > 100 || y < 0 || y > 100) return null;

          return (
            <div
              key={property?.id}
              className="absolute pointer-events-auto transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <Button
                variant={selectedProperty?.id === property?.id ? "default" : "secondary"}
                size="sm"
                onClick={() => handleMarkerClick(property)}
                className="shadow-elevated hover:shadow-lg transition-all duration-200 min-w-0 px-2 py-1 h-auto"
              >
                <span className="font-body font-semibold text-xs">
                  {formatPrice(property?.price)}
                </span>
              </Button>
            </div>
          );
        })}
      </div>
      {/* Property Details Popup */}
      {selectedProperty && (
        <div className="absolute bottom-4 left-4 right-4 max-w-sm mx-auto">
          <div className="bg-card border border-border rounded-lg shadow-elevated p-1">
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClosePopup}
                className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-white shadow-subtle"
              >
                <Icon name="X" size={16} />
              </Button>
              <PropertyCard
                property={selectedProperty}
                isFavorite={favorites?.includes(selectedProperty?.id)}
                onToggleFavorite={onToggleFavorite}
              />
            </div>
          </div>
        </div>
      )}
      {/* Map Legend */}
      <div className="absolute top-4 right-4 bg-card border border-border rounded-lg shadow-elevated p-3">
        <h4 className="font-heading font-semibold text-sm text-foreground mb-2">
          Légende
        </h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-secondary rounded"></div>
            <span className="font-body text-muted-foreground">Bien disponible</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded"></div>
            <span className="font-body text-muted-foreground">Bien sélectionné</span>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-border">
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="MapPin" size={12} />
            <span className="font-body">{properties?.length} biens affichés</span>
          </div>
        </div>
      </div>
      {/* Loading Overlay */}
      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 pointer-events-none transition-opacity duration-200">
        <div className="bg-card rounded-lg p-4 shadow-elevated">
          <div className="flex items-center space-x-2">
            <div className="animate-spin">
              <Icon name="Loader2" size={16} className="text-primary" />
            </div>
            <span className="font-body text-sm text-foreground">
              Chargement de la carte...
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;