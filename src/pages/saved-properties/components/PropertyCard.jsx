import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PropertyCard = ({ 
  property, 
  onRemove, 
  onToggleCompare, 
  isSelected, 
  showComparison 
}) => {
  const navigate = useNavigate();
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemove = async () => {
    setIsRemoving(true);
    await onRemove(property.id);
    setIsRemoving(false);
  };

  const handleViewDetails = () => {
    navigate(`/property-details?id=${property.id}`);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date(date));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'text-success bg-success/10';
      case 'rented': return 'text-error bg-error/10';
      case 'price_changed': return 'text-warning bg-warning/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'available': return 'Disponible';
      case 'rented': return 'Loué';
      case 'price_changed': return 'Prix modifié';
      default: return 'Inconnu';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden shadow-subtle hover:shadow-elevated transition-all duration-200 ${
      isSelected ? 'ring-2 ring-primary' : ''
    }`}>
      {/* Property Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={property.images[0]}
          alt={`${property.title} - Image principale`}
          className="w-full h-full object-cover"
        />
        
        {/* Status Badge */}
        <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(property.status)}`}>
          {getStatusText(property.status)}
        </div>

        {/* Comparison Checkbox */}
        {showComparison && (
          <div className="absolute top-3 right-3">
            <button
              onClick={() => onToggleCompare(property.id)}
              className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors duration-200 ${
                isSelected 
                  ? 'bg-primary border-primary text-primary-foreground' 
                  : 'bg-card border-border hover:border-primary'
              }`}
            >
              {isSelected && <Icon name="Check" size={14} />}
            </button>
          </div>
        )}

        {/* Price Change Indicator */}
        {property.priceChange && (
          <div className={`absolute bottom-3 left-3 px-2 py-1 rounded text-xs font-medium ${
            property.priceChange > 0 ? 'bg-error text-error-foreground' : 'bg-success text-success-foreground'
          }`}>
            {property.priceChange > 0 ? '+' : ''}{formatPrice(property.priceChange)}
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-heading font-semibold text-lg text-card-foreground line-clamp-1">
            {property.title}
          </h3>
          <div className="text-right">
            <p className="font-heading font-bold text-xl text-primary">
              {formatPrice(property.price)}
            </p>
            <p className="font-caption text-xs text-muted-foreground">
              /mois
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1 mb-3">
          <Icon name="MapPin" size={14} className="text-muted-foreground" />
          <p className="font-body text-sm text-muted-foreground line-clamp-1">
            {property.location}
          </p>
        </div>

        {/* Property Features */}
        <div className="flex items-center space-x-4 mb-3 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Home" size={14} />
            <span>{property.surface}m²</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Bed" size={14} />
            <span>{property.rooms} pièces</span>
          </div>
          {property.furnished && (
            <div className="flex items-center space-x-1">
              <Icon name="Sofa" size={14} />
              <span>Meublé</span>
            </div>
          )}
        </div>

        {/* Save Date */}
        <div className="flex items-center space-x-1 mb-4">
          <Icon name="Calendar" size={14} className="text-muted-foreground" />
          <p className="font-caption text-xs text-muted-foreground">
            Ajouté le {formatDate(property.savedDate)}
          </p>
        </div>

        {/* Personal Note Preview */}
        {property.note && (
          <div className="mb-4 p-2 bg-muted rounded text-sm">
            <p className="font-caption text-muted-foreground line-clamp-2">
              <Icon name="StickyNote" size={12} className="inline mr-1" />
              {property.note}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <Button
            variant="default"
            size="sm"
            onClick={handleViewDetails}
            className="flex-1"
            iconName="Eye"
            iconPosition="left"
            iconSize={14}
          >
            Voir détails
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleRemove}
            loading={isRemoving}
            iconName="Trash2"
            iconSize={14}
            className="text-error hover:text-error hover:border-error"
          >
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;