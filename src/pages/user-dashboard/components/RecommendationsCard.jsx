import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecommendationsCard = ({ recommendations, onViewAll }) => {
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
            <Icon name="Sparkles" size={20} className="text-warning" />
            <span>Recommandations</span>
          </h3>
          <Button variant="ghost" size="sm" onClick={onViewAll}>
            Voir tout
            <Icon name="ArrowRight" size={16} className="ml-1" />
          </Button>
        </div>
      </div>
      <div className="p-6">
        {recommendations?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Sparkles" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="font-body text-muted-foreground mb-2">
              Aucune recommandation
            </p>
            <p className="font-caption text-xs text-muted-foreground">
              Effectuez des recherches pour recevoir des recommandations personnalisées
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {recommendations?.slice(0, 3)?.map((property) => (
              <div
                key={property?.id}
                onClick={() => handlePropertyClick(property?.id)}
                className="group cursor-pointer flex items-center space-x-4 p-4 rounded-lg hover:bg-muted/30 transition-colors duration-200"
              >
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={property?.image}
                    alt={property?.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  {property?.isNew && (
                    <div className="absolute top-1 left-1 bg-success text-success-foreground text-xs px-1 py-0.5 rounded">
                      Nouveau
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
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
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="Bed" size={12} />
                        <span>{property?.bedrooms}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Bath" size={12} />
                        <span>{property?.bathrooms}</span>
                      </div>
                    </div>
                  </div>
                  
                  {property?.matchReason && (
                    <p className="font-caption text-xs text-accent mt-1">
                      {property?.matchReason}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendationsCard;