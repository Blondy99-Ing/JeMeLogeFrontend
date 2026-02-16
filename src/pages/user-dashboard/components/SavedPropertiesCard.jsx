import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SavedPropertiesCard = ({ properties, onViewAll }) => {
  const navigate = useNavigate();

  const handlePropertyClick = (propertyId) => {
    navigate(`/property-details?id=${propertyId}`);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Heart" size={20} className="text-error" />
            <span>Mes Favoris</span>
          </h3>
          <Button variant="ghost" size="sm" onClick={onViewAll}>
            Voir tout
            <Icon name="ArrowRight" size={16} className="ml-1" />
          </Button>
        </div>
      </div>
      <div className="p-6">
        {properties?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Heart" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="font-body text-muted-foreground mb-2">
              Aucun bien sauvegardé
            </p>
            <p className="font-caption text-xs text-muted-foreground">
              Ajoutez des biens à vos favoris pour les retrouver facilement
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {properties?.slice(0, 4)?.map((property) => (
              <div
                key={property?.id}
                onClick={() => handlePropertyClick(property?.id)}
                className="group cursor-pointer bg-muted/30 rounded-lg overflow-hidden hover:shadow-subtle transition-all duration-200"
              >
                <div className="relative h-32 overflow-hidden">
                  <Image
                    src={property?.image}
                    alt={property?.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute top-2 right-2">
                    <div className="bg-error text-error-foreground p-1 rounded-full">
                      <Icon name="Heart" size={12} />
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="font-body font-semibold text-sm text-foreground truncate mb-1">
                    {property?.title}
                  </h4>
                  <p className="font-caption text-xs text-muted-foreground mb-2 flex items-center">
                    <Icon name="MapPin" size={12} className="mr-1" />
                    {property?.location}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-sm text-primary">
                      {formatPrice(property?.price)}/mois
                    </span>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Icon name="Bed" size={12} />
                      <span>{property?.bedrooms}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedPropertiesCard;