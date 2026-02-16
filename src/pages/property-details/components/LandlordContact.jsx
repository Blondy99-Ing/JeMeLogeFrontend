import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LandlordContact = ({ landlord, onContactClick, onToggleFavorite, isFavorite }) => {
  const [showPhone, setShowPhone] = useState(false);

  const handlePhoneReveal = () => {
    setShowPhone(true);
  };

  const formatPhoneNumber = (phone) => {
    if (!showPhone) {
      return phone?.substring(0, 6) + '••••••';
    }
    return phone?.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
  };

  const getVerificationBadge = () => {
    if (landlord?.verified) {
      return (
        <div className="flex items-center space-x-1 text-success">
          <Icon name="ShieldCheck" size={14} />
          <span className="text-xs font-body">Vérifié</span>
        </div>
      );
    }
    return null;
  };

  const getResponseTime = () => {
    const times = {
      'fast': { text: 'Répond rapidement', color: 'text-success', icon: 'Zap' },
      'medium': { text: 'Répond sous 24h', color: 'text-warning', icon: 'Clock' },
      'slow': { text: 'Répond sous 48h', color: 'text-muted-foreground', icon: 'Clock' }
    };
    
    const responseTime = times?.[landlord?.responseTime] || times?.medium;
    
    return (
      <div className={`flex items-center space-x-1 ${responseTime?.color}`}>
        <Icon name={responseTime?.icon} size={14} />
        <span className="text-xs font-body">{responseTime?.text}</span>
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      {/* Landlord Profile */}
      <div className="flex items-start space-x-4 mb-6">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
            <Image
              src={landlord?.avatar}
              alt={`Photo de profil de ${landlord?.name}`}
              className="w-full h-full object-cover"
            />
          </div>
          {landlord?.verified && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
              <Icon name="Check" size={12} className="text-white" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
            {landlord?.name}
          </h3>
          <p className="font-body text-sm text-muted-foreground mb-2">
            {landlord?.title || 'Propriétaire'}
          </p>
          
          <div className="space-y-1">
            {getVerificationBadge()}
            {getResponseTime()}
          </div>
        </div>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-muted/30 rounded-lg">
          <p className="font-heading font-semibold text-lg text-foreground">
            {landlord?.propertiesCount || 0}
          </p>
          <p className="font-body text-xs text-muted-foreground">
            Biens en ligne
          </p>
        </div>
        <div className="text-center p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center justify-center space-x-1 mb-1">
            {[...Array(5)]?.map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={12}
                className={i < Math.floor(landlord?.rating || 0) 
                  ? 'text-warning fill-current' :'text-muted-foreground'
                }
              />
            ))}
          </div>
          <p className="font-body text-xs text-muted-foreground">
            {landlord?.reviewsCount || 0} avis
          </p>
        </div>
      </div>
      {/* Contact Information */}
      <div className="space-y-3 mb-6">
        {landlord?.phone && (
          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2">
              <Icon name="Phone" size={16} className="text-muted-foreground" />
              <span className="font-body text-sm text-foreground font-data">
                {formatPhoneNumber(landlord?.phone)}
              </span>
            </div>
            {!showPhone && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePhoneReveal}
                className="text-xs"
              >
                Afficher
              </Button>
            )}
          </div>
        )}
        
        {landlord?.email && (
          <div className="flex items-center space-x-2 p-3 bg-muted/30 rounded-lg">
            <Icon name="Mail" size={16} className="text-muted-foreground" />
            <span className="font-body text-sm text-foreground font-data">
              {landlord?.email}
            </span>
          </div>
        )}
      </div>
      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          variant="default"
          fullWidth
          onClick={onContactClick}
          iconName="MessageCircle"
          iconPosition="left"
          className="font-body font-semibold"
        >
          Contacter le propriétaire
        </Button>
        
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            onClick={onToggleFavorite}
            iconName={isFavorite ? "Heart" : "Heart"}
            iconPosition="left"
            className={`font-body ${isFavorite ? 'text-error border-error hover:bg-error/5' : ''}`}
          >
            {isFavorite ? 'Retiré' : 'Favoris'}
          </Button>
          
          <Button
            variant="outline"
            iconName="BarChart3"
            iconPosition="left"
            className="font-body"
          >
            Comparer
          </Button>
        </div>
      </div>
      {/* Additional Info */}
      {landlord?.memberSince && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="Calendar" size={14} />
            <span className="font-body text-xs">
              Membre depuis {landlord?.memberSince}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandlordContact;