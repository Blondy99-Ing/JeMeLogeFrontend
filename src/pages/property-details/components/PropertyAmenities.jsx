import React from 'react';
import Icon from '../../../components/AppIcon';

const PropertyAmenities = ({ amenities = [] }) => {
  const amenityIcons = {
    'WiFi': 'Wifi',
    'Parking': 'Car',
    'Balcon': 'TreePine',
    'Terrasse': 'Sun',
    'Cave': 'Archive',
    'Climatisation': 'Wind',
    'Chauffage': 'Flame',
    'Lave-vaisselle': 'Utensils',
    'Lave-linge': 'Shirt',
    'Sèche-linge': 'Wind',
    'Four': 'ChefHat',
    'Micro-ondes': 'Zap',
    'Réfrigérateur': 'Refrigerator',
    'Télévision': 'Tv',
    'Jardin': 'Trees',
    'Piscine': 'Waves',
    'Salle de sport': 'Dumbbell',
    'Concierge': 'UserCheck',
    'Sécurité': 'Shield',
    'Interphone': 'Phone',
    'Digicode': 'KeyRound',
    'Fibre optique': 'Cable',
    'Cheminée': 'Flame',
    'Dressing': 'Shirt',
    'Bureau': 'Briefcase',
    'Buanderie': 'Washing',
    'Cellier': 'Package'
  };

  const getAmenityIcon = (amenity) => {
    return amenityIcons?.[amenity] || 'Check';
  };

  if (!amenities?.length) {
    return (
      <div className="text-center py-8">
        <Icon name="Home" size={48} className="text-muted-foreground mx-auto mb-2" />
        <p className="text-muted-foreground font-body">Aucun équipement spécifié</p>
      </div>
    );
  }

  // Group amenities by category for better organization
  const categorizedAmenities = {
    'Équipements de base': amenities?.filter(a => 
      ['WiFi', 'Parking', 'Chauffage', 'Climatisation']?.includes(a)
    ),
    'Électroménager': amenities?.filter(a => 
      ['Lave-vaisselle', 'Lave-linge', 'Sèche-linge', 'Four', 'Micro-ondes', 'Réfrigérateur']?.includes(a)
    ),
    'Espaces extérieurs': amenities?.filter(a => 
      ['Balcon', 'Terrasse', 'Jardin', 'Piscine']?.includes(a)
    ),
    'Sécurité': amenities?.filter(a => 
      ['Sécurité', 'Interphone', 'Digicode', 'Concierge']?.includes(a)
    ),
    'Autres': amenities?.filter(a => 
      !['WiFi', 'Parking', 'Chauffage', 'Climatisation', 'Lave-vaisselle', 'Lave-linge', 'Sèche-linge', 'Four', 'Micro-ondes', 'Réfrigérateur', 'Balcon', 'Terrasse', 'Jardin', 'Piscine', 'Sécurité', 'Interphone', 'Digicode', 'Concierge']?.includes(a)
    )
  };

  return (
    <div className="space-y-6">
      <h2 className="font-heading font-semibold text-xl text-foreground">
        Équipements et services
      </h2>
      {Object.entries(categorizedAmenities)?.map(([category, items]) => {
        if (!items?.length) return null;
        
        return (
          <div key={category}>
            <h3 className="font-body font-semibold text-foreground mb-3">
              {category}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {items?.map((amenity, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 bg-card border border-border rounded-lg hover:shadow-subtle transition-shadow duration-200"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon 
                      name={getAmenityIcon(amenity)} 
                      size={16} 
                      className="text-success" 
                    />
                  </div>
                  <span className="font-body text-foreground">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {/* If no categorized amenities, show all in a simple grid */}
      {Object.values(categorizedAmenities)?.every(items => !items?.length) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {amenities?.map((amenity, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 p-3 bg-card border border-border rounded-lg hover:shadow-subtle transition-shadow duration-200"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                <Icon 
                  name={getAmenityIcon(amenity)} 
                  size={16} 
                  className="text-success" 
                />
              </div>
              <span className="font-body text-foreground">{amenity}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PropertyAmenities;