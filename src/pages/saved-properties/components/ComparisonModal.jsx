import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ComparisonModal = ({ properties, onClose, onRemoveFromComparison }) => {
  if (!properties || properties?.length === 0) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  const comparisonFeatures = [
    { key: 'price', label: 'Prix mensuel', format: formatPrice },
    { key: 'surface', label: 'Surface', format: (value) => `${value}m²` },
    { key: 'rooms', label: 'Nombre de pièces', format: (value) => `${value} pièces` },
    { key: 'location', label: 'Localisation', format: (value) => value },
    { key: 'furnished', label: 'Meublé', format: (value) => value ? 'Oui' : 'Non' },
    { key: 'parking', label: 'Parking', format: (value) => value ? 'Oui' : 'Non' },
    { key: 'balcony', label: 'Balcon/Terrasse', format: (value) => value ? 'Oui' : 'Non' },
    { key: 'elevator', label: 'Ascenseur', format: (value) => value ? 'Oui' : 'Non' },
    { key: 'charges', label: 'Charges', format: formatPrice },
    { key: 'deposit', label: 'Dépôt de garantie', format: formatPrice }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-elevated max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="GitCompare" size={20} className="text-primary" />
            <h2 className="font-heading font-semibold text-xl text-card-foreground">
              Comparaison des biens ({properties?.length})
            </h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          />
        </div>

        {/* Comparison Content */}
        <div className="overflow-auto max-h-[calc(90vh-80px)]">
          <div className="p-6">
            {/* Property Images and Titles */}
            <div className="grid gap-4 mb-6" style={{ gridTemplateColumns: `repeat(${properties?.length}, 1fr)` }}>
              {properties?.map((property) => (
                <div key={property?.id} className="relative">
                  <div className="aspect-video rounded-lg overflow-hidden mb-3">
                    <Image
                      src={property?.images?.[0]}
                      alt={property?.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-card-foreground line-clamp-2 mb-1">
                        {property?.title}
                      </h3>
                      <p className="font-heading font-bold text-xl text-primary">
                        {formatPrice(property?.price)}/mois
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onRemoveFromComparison(property?.id)}
                      iconName="X"
                      iconSize={16}
                      className="text-muted-foreground hover:text-error"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Comparison Table */}
            <div className="border border-border rounded-lg overflow-hidden">
              {comparisonFeatures?.map((feature, index) => (
                <div
                  key={feature?.key}
                  className={`grid gap-4 p-4 ${
                    index % 2 === 0 ? 'bg-muted/30' : 'bg-card'
                  }`}
                  style={{ gridTemplateColumns: `200px repeat(${properties?.length}, 1fr)` }}
                >
                  <div className="font-body font-medium text-card-foreground">
                    {feature?.label}
                  </div>
                  {properties?.map((property) => (
                    <div key={property?.id} className="font-body text-sm text-muted-foreground">
                      {property?.[feature?.key] !== undefined && property?.[feature?.key] !== null
                        ? feature?.format(property?.[feature?.key])
                        : 'Non spécifié'
                      }
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center space-x-4 mt-6">
              {properties?.map((property) => (
                <Button
                  key={property?.id}
                  variant="default"
                  onClick={() => window.open(`/property-details?id=${property?.id}`, '_blank')}
                  iconName="ExternalLink"
                  iconPosition="right"
                  iconSize={14}
                  className="flex-1"
                >
                  Voir {property?.title?.split(' ')?.[0]}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;