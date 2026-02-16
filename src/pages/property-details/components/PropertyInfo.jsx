import React from 'react';
import Icon from '../../../components/AppIcon';

const PropertyInfo = ({ property }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  const formatSurface = (surface) => {
    return `${surface} m²`;
  };

  const basicDetails = [
    {
      icon: 'Euro',
      label: 'Loyer',
      value: `${formatPrice(property?.price)}/mois`,
      highlight: true
    },
    {
      icon: 'Maximize',
      label: 'Surface',
      value: formatSurface(property?.surface)
    },
    {
      icon: 'Bed',
      label: 'Chambres',
      value: property?.bedrooms
    },
    {
      icon: 'Bath',
      label: 'Salles de bain',
      value: property?.bathrooms
    },
    {
      icon: 'Home',
      label: 'Type',
      value: property?.type
    },
    {
      icon: 'Calendar',
      label: 'Disponible',
      value: property?.availableFrom
    }
  ];

  const additionalDetails = [
    {
      label: 'Charges',
      value: property?.charges ? `${formatPrice(property?.charges)}/mois` : 'Incluses'
    },
    {
      label: 'Dépôt de garantie',
      value: formatPrice(property?.deposit)
    },
    {
      label: 'Étage',
      value: property?.floor
    },
    {
      label: 'Ascenseur',
      value: property?.elevator ? 'Oui' : 'Non'
    },
    {
      label: 'Meublé',
      value: property?.furnished ? 'Oui' : 'Non'
    },
    {
      label: 'Animaux',
      value: property?.petsAllowed ? 'Autorisés' : 'Non autorisés'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Title and Basic Info */}
      <div>
        <h1 className="font-heading font-bold text-3xl text-foreground mb-2">
          {property?.title}
        </h1>
        <div className="flex items-center space-x-2 text-muted-foreground mb-4">
          <Icon name="MapPin" size={16} />
          <span className="font-body">{property?.address}</span>
        </div>
        
        {/* Property Status */}
        <div className="flex items-center space-x-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-body font-medium ${
            property?.status === 'available' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
          }`}>
            <Icon 
              name={property?.status === 'available' ? 'CheckCircle' : 'Clock'} 
              size={14} 
              className="mr-1" 
            />
            {property?.status === 'available' ? 'Disponible' : 'Bientôt disponible'}
          </span>
          
          {property?.verified && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-body font-medium bg-primary/10 text-primary">
              <Icon name="Shield" size={14} className="mr-1" />
              Vérifié
            </span>
          )}
        </div>
      </div>
      {/* Basic Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {basicDetails?.map((detail, index) => (
          <div 
            key={index}
            className={`p-4 rounded-lg border border-border ${
              detail?.highlight ? 'bg-primary/5 border-primary/20' : 'bg-card'
            }`}
          >
            <div className="flex items-center space-x-2 mb-1">
              <Icon 
                name={detail?.icon} 
                size={18} 
                className={detail?.highlight ? 'text-primary' : 'text-muted-foreground'} 
              />
              <span className="font-body text-sm text-muted-foreground">
                {detail?.label}
              </span>
            </div>
            <p className={`font-heading font-semibold ${
              detail?.highlight ? 'text-primary text-lg' : 'text-foreground'
            }`}>
              {detail?.value}
            </p>
          </div>
        ))}
      </div>
      {/* Description */}
      <div>
        <h2 className="font-heading font-semibold text-xl text-foreground mb-4">
          Description
        </h2>
        <div className="prose prose-sm max-w-none">
          <p className="font-body text-muted-foreground leading-relaxed whitespace-pre-line">
            {property?.description}
          </p>
        </div>
      </div>
      {/* Additional Details */}
      <div>
        <h2 className="font-heading font-semibold text-xl text-foreground mb-4">
          Informations complémentaires
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {additionalDetails?.map((detail, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
              <span className="font-body text-muted-foreground">{detail?.label}</span>
              <span className="font-body font-medium text-foreground">{detail?.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyInfo;