import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PropertyListItem = ({ property, onToggleFavorite, isFavorite = false }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/property-details?id=${property?.id}`);
  };

  const handleToggleFavorite = (e) => {
    e?.stopPropagation();
    onToggleFavorite(property?.id);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0
    })?.format(price);
  };

  const getPropertyTypeIcon = (type) => {
    const iconMap = {
      'appartement': 'Building',
      'maison': 'Home',
      'studio': 'Square',
      'colocation': 'Users'
    };
    return iconMap?.[type] || 'Building';
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-subtle hover:shadow-elevated transition-all duration-300 group cursor-pointer">
      <div className="flex flex-col sm:flex-row" onClick={handleViewDetails}>
        {/* Image */}
        <div className="relative w-full sm:w-80 h-48 sm:h-40 flex-shrink-0 overflow-hidden">
          <Image
            src={property?.images?.[0]}
            alt={property?.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleToggleFavorite}
            className={`absolute top-3 right-3 bg-white/90 hover:bg-white shadow-subtle ${
              isFavorite ? 'text-error' : 'text-muted-foreground hover:text-error'
            }`}
          >
            <Icon 
              name={isFavorite ? "Heart" : "Heart"} 
              size={16}
              className={isFavorite ? 'fill-current' : ''}
            />
          </Button>

          {/* Property Type Badge */}
          <div className="absolute top-3 left-3 bg-primary/90 text-primary-foreground px-2 py-1 rounded-md text-xs font-body font-medium flex items-center space-x-1">
            <Icon name={getPropertyTypeIcon(property?.type)} size={12} />
            <span className="capitalize">{property?.type}</span>
          </div>

          {/* Image Count */}
          {property?.images?.length > 1 && (
            <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded-md text-xs font-body flex items-center space-x-1">
              <Icon name="Camera" size={12} />
              <span>{property?.images?.length}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-4 sm:p-6">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-semibold text-lg text-foreground line-clamp-1 mb-1">
                  {property?.title}
                </h3>
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Icon name="MapPin" size={14} />
                  <span className="font-body text-sm line-clamp-1">{property?.location}</span>
                </div>
              </div>
              <div className="text-right ml-4">
                <span className="font-heading font-bold text-xl text-primary">
                  {formatPrice(property?.price)}
                </span>
                <div className="font-body text-xs text-muted-foreground">/mois</div>
              </div>
            </div>

            {/* Property Details */}
            <div className="flex items-center space-x-6 mb-3 text-sm text-muted-foreground">
              {property?.rooms > 0 && (
                <div className="flex items-center space-x-1">
                  <Icon name="Bed" size={14} />
                  <span className="font-body">{property?.rooms} pièces</span>
                </div>
              )}
              
              {property?.surface && (
                <div className="flex items-center space-x-1">
                  <Icon name="Square" size={14} />
                  <span className="font-body">{property?.surface}m²</span>
                </div>
              )}
              
              {property?.floor && (
                <div className="flex items-center space-x-1">
                  <Icon name="Building" size={14} />
                  <span className="font-body">{property?.floor}e étage</span>
                </div>
              )}
            </div>

            {/* Description */}
            {property?.description && (
              <p className="font-body text-sm text-muted-foreground line-clamp-2 mb-3">
                {property?.description}
              </p>
            )}

            {/* Amenities */}
            {property?.amenities && property?.amenities?.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-4">
                {property?.amenities?.slice(0, 4)?.map((amenity) => (
                  <span
                    key={amenity}
                    className="bg-muted text-muted-foreground px-2 py-1 rounded-md text-xs font-body"
                  >
                    {amenity}
                  </span>
                ))}
                {property?.amenities?.length > 4 && (
                  <span className="text-muted-foreground text-xs font-body">
                    +{property?.amenities?.length - 4} autres
                  </span>
                )}
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                  <span className="font-heading font-semibold text-xs text-secondary-foreground">
                    {property?.landlord?.name?.charAt(0)}
                  </span>
                </div>
                <span className="font-body text-sm text-muted-foreground">
                  {property?.landlord?.name}
                </span>
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <Icon name="Clock" size={12} />
                  <span className="font-body">{property?.postedDate}</span>
                </div>
              </div>
              
              <Button
                variant="default"
                size="sm"
                onClick={handleViewDetails}
                iconName="ArrowRight"
                iconPosition="right"
                iconSize={14}
              >
                Voir détails
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyListItem;