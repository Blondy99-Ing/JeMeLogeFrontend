import React from 'react';
import Icon from '../../../components/AppIcon';

const PropertyLocation = ({ property }) => {
  const { address, coordinates, neighborhood } = property;

  const nearbyPlaces = [
    {
      type: 'Transports',
      icon: 'Train',
      items: [
        { name: 'Métro République', distance: '5 min à pied', type: 'metro' },
        { name: 'Bus 20, 65', distance: '2 min à pied', type: 'bus' },
        { name: 'Gare du Nord', distance: '15 min en métro', type: 'train' }
      ]
    },
    {
      type: 'Commerces',
      icon: 'ShoppingBag',
      items: [
        { name: 'Monoprix', distance: '3 min à pied', type: 'supermarket' },
        { name: 'Boulangerie Paul', distance: '1 min à pied', type: 'bakery' },
        { name: 'Pharmacie', distance: '4 min à pied', type: 'pharmacy' }
      ]
    },
    {
      type: 'Services',
      icon: 'Building',
      items: [
        { name: 'Poste', distance: '6 min à pied', type: 'post' },
        { name: 'Banque BNP', distance: '3 min à pied', type: 'bank' },
        { name: 'Médecin généraliste', distance: '8 min à pied', type: 'doctor' }
      ]
    },
    {
      type: 'Loisirs',
      icon: 'Coffee',
      items: [
        { name: 'Parc des Buttes-Chaumont', distance: '10 min à pied', type: 'park' },
        { name: 'Cinéma UGC', distance: '12 min à pied', type: 'cinema' },
        { name: 'Restaurants', distance: '1-5 min à pied', type: 'restaurant' }
      ]
    }
  ];

  const getItemIcon = (type) => {
    const icons = {
      metro: 'Train',
      bus: 'Bus',
      train: 'Train',
      supermarket: 'ShoppingCart',
      bakery: 'Coffee',
      pharmacy: 'Plus',
      post: 'Mail',
      bank: 'CreditCard',
      doctor: 'Stethoscope',
      park: 'Trees',
      cinema: 'Film',
      restaurant: 'Utensils'
    };
    return icons?.[type] || 'MapPin';
  };

  return (
    <div className="space-y-6">
      <h2 className="font-heading font-semibold text-xl text-foreground">
        Localisation et quartier
      </h2>
      {/* Address */}
      <div className="flex items-start space-x-3 p-4 bg-card border border-border rounded-lg">
        <Icon name="MapPin" size={20} className="text-primary mt-1 flex-shrink-0" />
        <div>
          <p className="font-body font-medium text-foreground">{address}</p>
          {neighborhood && (
            <p className="font-body text-sm text-muted-foreground mt-1">
              Quartier {neighborhood}
            </p>
          )}
        </div>
      </div>
      {/* Map */}
      <div className="w-full h-64 rounded-lg overflow-hidden border border-border">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title={`Localisation - ${address}`}
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${coordinates?.lat || 48.8566},${coordinates?.lng || 2.3522}&z=15&output=embed`}
          className="w-full h-full"
        />
      </div>
      {/* Nearby Places */}
      <div className="space-y-6">
        <h3 className="font-body font-semibold text-lg text-foreground">
          À proximité
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {nearbyPlaces?.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-3">
              <div className="flex items-center space-x-2">
                <Icon name={category?.icon} size={18} className="text-primary" />
                <h4 className="font-body font-semibold text-foreground">
                  {category?.type}
                </h4>
              </div>
              
              <div className="space-y-2">
                {category?.items?.map((item, itemIndex) => (
                  <div 
                    key={itemIndex}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <Icon 
                        name={getItemIcon(item?.type)} 
                        size={16} 
                        className="text-muted-foreground" 
                      />
                      <span className="font-body text-sm text-foreground">
                        {item?.name}
                      </span>
                    </div>
                    <span className="font-body text-xs text-muted-foreground">
                      {item?.distance}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Neighborhood Description */}
      {neighborhood && (
        <div className="p-4 bg-muted/30 rounded-lg">
          <h4 className="font-body font-semibold text-foreground mb-2">
            À propos du quartier
          </h4>
          <p className="font-body text-sm text-muted-foreground leading-relaxed">
            Le quartier {neighborhood} est un secteur dynamique et bien desservi, offrant un excellent équilibre entre vie urbaine et tranquillité résidentielle. Vous y trouverez de nombreux commerces de proximité, des espaces verts et d'excellentes connexions de transport en commun.
          </p>
        </div>
      )}
    </div>
  );
};

export default PropertyLocation;