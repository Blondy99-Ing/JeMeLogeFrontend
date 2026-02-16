import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PropertyCard = ({ property, onEdit, onStats, onManage }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })?.format(new Date(date));
  };

  const formatViews = (views) => {
    return new Intl.NumberFormat('fr-FR')?.format(views);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Disponible':
        return 'bg-success text-success-foreground';
      case 'Loué':
        return 'bg-error text-error-foreground';
      case 'En attente':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle hover:shadow-elevated transition-all duration-200">
      <div className="relative">
        <div className="w-full h-48 overflow-hidden rounded-t-lg">
          <Image
            src={property?.images?.[0]}
            alt={property?.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(property?.status)}`}>
          {property?.status}
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading font-semibold text-lg text-card-foreground line-clamp-2">
            {property?.title}
          </h3>
          <span className="font-heading font-bold text-lg text-primary ml-2">
            {formatPrice(property?.price)}/mois
          </span>
        </div>
        
        <div className="flex items-center text-muted-foreground text-sm mb-3">
          <Icon name="MapPin" size={14} className="mr-1" />
          <span className="truncate">{property?.location}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Icon name="Calendar" size={14} className="mr-1" />
              <span>{formatDate(property?.publishedDate)}</span>
            </div>
            <div className="flex items-center">
              <Icon name="Eye" size={14} className="mr-1" />
              <span>{formatViews(property?.views)} vues</span>
            </div>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(property?.id)}
            iconName="Edit"
            iconPosition="left"
            iconSize={14}
            className="flex-1"
          >
            Modifier
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onStats(property?.id)}
            iconName="BarChart3"
            iconPosition="left"
            iconSize={14}
            className="flex-1"
          >
            Stats
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onManage(property?.id)}
            iconName="Settings"
            iconPosition="left"
            iconSize={14}
            className="flex-1"
          >
            Gérer
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;