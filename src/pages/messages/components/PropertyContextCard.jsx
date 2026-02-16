import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PropertyContextCard = ({ property, onViewProperty }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  return (
    <div className="bg-muted/50 border border-border rounded-lg p-4 mb-4">
      <div className="flex items-start space-x-4">
        {/* Property Image */}
        <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
          <Image
            src={property?.images?.[0]}
            alt={property?.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Property Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="font-body font-semibold text-sm text-foreground truncate mb-1">
                {property?.title}
              </h3>
              
              <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={12} />
                  <span className="font-caption truncate">{property?.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Home" size={12} />
                  <span className="font-caption">{property?.type}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Bed" size={12} />
                    <span className="font-caption">{property?.bedrooms}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Bath" size={12} />
                    <span className="font-caption">{property?.bathrooms}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Square" size={12} />
                    <span className="font-caption">{property?.area}m²</span>
                  </div>
                </div>
                
                <div className="font-heading font-bold text-sm text-primary">
                  {formatPrice(property?.price)}/mois
                </div>
              </div>
            </div>

            {/* View Property Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewProperty(property?.id)}
              iconName="ExternalLink"
              iconPosition="right"
              iconSize={14}
              className="ml-3 flex-shrink-0"
            >
              Voir
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyContextCard;