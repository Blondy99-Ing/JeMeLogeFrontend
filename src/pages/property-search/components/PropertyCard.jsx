import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PropertyCard = ({ property, onToggleFavorite, isFavorite = false }) => {
  const navigate = useNavigate();
  const [imageLoading, setImageLoading] = useState(true);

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
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden" onClick={handleViewDetails}>
        <Image
          src={property?.images?.[0]}
          alt={property?.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onLoad={() => setImageLoading(false)}
        />
        
        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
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
      <div className="p-4" onClick={handleViewDetails}>
        {/* Price and Title */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-heading font-semibold text-lg text-foreground line-clamp-1">
              {property?.title}
            </h3>
            <span className="font-heading font-bold text-lg text-primary">
              {formatPrice(property?.price)}/mois
            </span>
          </div>
          
          {/* Location */}
          <div className="flex items-center space-x-1 text-muted-foreground">
            <Icon name="MapPin" size={14} />
            <span className="font-body text-sm line-clamp-1">{property?.location}</span>
          </div>
        </div>

        {/* Property Details */}
        <div className="flex items-center space-x-4 mb-3 text-sm text-muted-foreground">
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

        {/* Amenities */}
        {property?.amenities && property?.amenities?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {property?.amenities?.slice(0, 3)?.map((amenity) => (
              <span
                key={amenity}
                className="bg-muted text-muted-foreground px-2 py-1 rounded-md text-xs font-body"
              >
                {amenity}
              </span>
            ))}
            {property?.amenities?.length > 3 && (
              <span className="text-muted-foreground text-xs font-body">
                +{property?.amenities?.length - 3} autres
              </span>
            )}
          </div>
        )}

        {/* Landlord Info */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
              <span className="font-heading font-semibold text-xs text-secondary-foreground">
                {property?.landlord?.name?.charAt(0)}
              </span>
            </div>
            <span className="font-body text-sm text-muted-foreground">
              {property?.landlord?.name}
            </span>
          </div>
          
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="Clock" size={12} />
            <span className="font-body">{property?.postedDate}</span>
          </div>
        </div>

        {/* Action Button */}
        <Button
          variant="default"
          onClick={handleViewDetails}
          className="w-full mt-4"
          iconName="ArrowRight"
          iconPosition="right"
          iconSize={16}
        >
          Voir détails
        </Button>
      </div>
    </div>
  );
};

export default PropertyCard;