import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PropertyManagementCard = ({ properties, onViewAll, onAddProperty }) => {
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

  const getStatusColor = (status) => {
    const statusMap = {
      available: 'text-success bg-success/10',
      rented: 'text-primary bg-primary/10',
      pending: 'text-warning bg-warning/10',
      maintenance: 'text-error bg-error/10'
    };
    return statusMap?.[status] || 'text-muted-foreground bg-muted';
  };

  const getStatusText = (status) => {
    const statusMap = {
      available: 'Disponible',
      rented: 'Loué',
      pending: 'En attente',
      maintenance: 'Maintenance'
    };
    return statusMap?.[status] || status;
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Building2" size={20} className="text-primary" />
            <span>Mes Biens</span>
          </h3>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={onAddProperty}>
              <Icon name="Plus" size={16} className="mr-1" />
              Ajouter
            </Button>
            <Button variant="ghost" size="sm" onClick={onViewAll}>
              Voir tout
              <Icon name="ArrowRight" size={16} className="ml-1" />
            </Button>
          </div>
        </div>
      </div>
      <div className="p-6">
        {properties?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Building2" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="font-body text-muted-foreground mb-2">
              Aucun bien enregistré
            </p>
            <p className="font-caption text-xs text-muted-foreground mb-4">
              Commencez par ajouter votre premier bien à louer
            </p>
            <Button variant="default" onClick={onAddProperty}>
              <Icon name="Plus" size={16} className="mr-2" />
              Ajouter un bien
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {properties?.slice(0, 3)?.map((property) => (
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
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-body font-semibold text-sm text-foreground truncate">
                      {property?.title}
                    </h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(property?.status)}`}>
                      {getStatusText(property?.status)}
                    </span>
                  </div>
                  
                  <p className="font-caption text-xs text-muted-foreground mb-2 flex items-center">
                    <Icon name="MapPin" size={12} className="mr-1" />
                    {property?.location}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-sm text-primary">
                      {formatPrice(property?.price)}/mois
                    </span>
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="Eye" size={12} />
                        <span>{property?.views || 0}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="MessageCircle" size={12} />
                        <span>{property?.inquiries || 0}</span>
                      </div>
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

export default PropertyManagementCard;