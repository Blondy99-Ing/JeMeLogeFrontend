import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  filters, 
  onFiltersChange, 
  isVisible, 
  onClose,
  className = "" 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const housingTypes = [
    { id: 'appartement', label: 'Appartement', count: 245 },
    { id: 'maison', label: 'Maison', count: 128 },
    { id: 'studio', label: 'Studio', count: 89 },
    { id: 'colocation', label: 'Colocation', count: 156 }
  ];

  const amenities = [
    { id: 'parking', label: 'Parking', icon: 'Car' },
    { id: 'balcony', label: 'Balcon', icon: 'TreePine' },
    { id: 'garden', label: 'Jardin', icon: 'Flower' },
    { id: 'elevator', label: 'Ascenseur', icon: 'ArrowUp' },
    { id: 'furnished', label: 'Meublé', icon: 'Sofa' },
    { id: 'pets', label: 'Animaux acceptés', icon: 'Heart' }
  ];

  const handleLocationChange = (value) => {
    setLocalFilters(prev => ({ ...prev, location: value }));
  };

  const handleBudgetChange = (type, value) => {
    setLocalFilters(prev => ({
      ...prev,
      budget: { ...prev?.budget, [type]: parseInt(value) || 0 }
    }));
  };

  const handleHousingTypeChange = (typeId, checked) => {
    setLocalFilters(prev => ({
      ...prev,
      housingTypes: checked 
        ? [...prev?.housingTypes, typeId]
        : prev?.housingTypes?.filter(id => id !== typeId)
    }));
  };

  const handleRoomsChange = (value) => {
    setLocalFilters(prev => ({ ...prev, rooms: parseInt(value) || 0 }));
  };

  const handleSurfaceChange = (type, value) => {
    setLocalFilters(prev => ({
      ...prev,
      surface: { ...prev?.surface, [type]: parseInt(value) || 0 }
    }));
  };

  const handleAmenityChange = (amenityId, checked) => {
    setLocalFilters(prev => ({
      ...prev,
      amenities: checked 
        ? [...prev?.amenities, amenityId]
        : prev?.amenities?.filter(id => id !== amenityId)
    }));
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation?.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position?.coords;
          // Mock reverse geocoding
          const mockLocation = "Paris 11ème arrondissement";
          setLocalFilters(prev => ({ 
            ...prev, 
            location: mockLocation,
            coordinates: { lat: latitude, lng: longitude }
          }));
        },
        (error) => {
          console.error('Geolocation error:', error);
        }
      );
    }
  };

  const handleApplyFilters = () => {
    onFiltersChange(localFilters);
    if (onClose) onClose();
  };

  const handleResetFilters = () => {
    const resetFilters = {
      location: '',
      budget: { min: 500, max: 2000 },
      housingTypes: [],
      rooms: 0,
      surface: { min: 0, max: 200 },
      amenities: [],
      coordinates: null
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const panelClasses = `
    bg-card border-r border-border h-full overflow-y-auto
    ${className}
  `;

  return (
    <div className={panelClasses}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading font-semibold text-lg text-foreground">
            Filtres de recherche
          </h2>
          {onClose && (
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          )}
        </div>

        {/* Location Search */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-3">
            <Input
              label="Localisation"
              type="text"
              placeholder="Ville, quartier, code postal..."
              value={localFilters?.location}
              onChange={(e) => handleLocationChange(e?.target?.value)}
              className="flex-1"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={handleGetLocation}
              className="mt-6"
              title="Utiliser ma position"
            >
              <Icon name="MapPin" size={16} />
            </Button>
          </div>
        </div>

        {/* Budget Range */}
        <div className="mb-6">
          <label className="block font-body font-medium text-sm text-foreground mb-3">
            Budget mensuel
          </label>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Input
                type="number"
                placeholder="Min"
                value={localFilters?.budget?.min}
                onChange={(e) => handleBudgetChange('min', e?.target?.value)}
                className="flex-1"
              />
              <span className="text-muted-foreground">-</span>
              <Input
                type="number"
                placeholder="Max"
                value={localFilters?.budget?.max}
                onChange={(e) => handleBudgetChange('max', e?.target?.value)}
                className="flex-1"
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{localFilters?.budget?.min}€</span>
              <span>{localFilters?.budget?.max}€</span>
            </div>
          </div>
        </div>

        {/* Housing Types */}
        <div className="mb-6">
          <label className="block font-body font-medium text-sm text-foreground mb-3">
            Type de logement
          </label>
          <div className="space-y-2">
            {housingTypes?.map((type) => (
              <div key={type?.id} className="flex items-center justify-between">
                <Checkbox
                  label={type?.label}
                  checked={localFilters?.housingTypes?.includes(type?.id)}
                  onChange={(e) => handleHousingTypeChange(type?.id, e?.target?.checked)}
                />
                <span className="text-xs text-muted-foreground">
                  ({type?.count})
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Advanced Filters Toggle */}
        <Button
          variant="ghost"
          onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
          className="w-full justify-between mb-4"
        >
          <span className="font-body font-medium">Filtres avancés</span>
          <Icon 
            name={isAdvancedOpen ? "ChevronUp" : "ChevronDown"} 
            size={16} 
          />
        </Button>

        {/* Advanced Filters */}
        {isAdvancedOpen && (
          <div className="space-y-6 border-t border-border pt-6">
            {/* Number of Rooms */}
            <div>
              <label className="block font-body font-medium text-sm text-foreground mb-3">
                Nombre de pièces (minimum)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3, 4, 5]?.map((num) => (
                  <Button
                    key={num}
                    variant={localFilters?.rooms === num ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleRoomsChange(num)}
                    className="text-xs"
                  >
                    {num === 0 ? 'Tous' : num === 5 ? '5+' : num}
                  </Button>
                ))}
              </div>
            </div>

            {/* Surface Area */}
            <div>
              <label className="block font-body font-medium text-sm text-foreground mb-3">
                Surface (m²)
              </label>
              <div className="flex items-center space-x-3">
                <Input
                  type="number"
                  placeholder="Min"
                  value={localFilters?.surface?.min}
                  onChange={(e) => handleSurfaceChange('min', e?.target?.value)}
                  className="flex-1"
                />
                <span className="text-muted-foreground">-</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={localFilters?.surface?.max}
                  onChange={(e) => handleSurfaceChange('max', e?.target?.value)}
                  className="flex-1"
                />
              </div>
            </div>

            {/* Amenities */}
            <div>
              <label className="block font-body font-medium text-sm text-foreground mb-3">
                Équipements
              </label>
              <div className="grid grid-cols-2 gap-2">
                {amenities?.map((amenity) => (
                  <Checkbox
                    key={amenity?.id}
                    label={
                      <div className="flex items-center space-x-2">
                        <Icon name={amenity?.icon} size={14} />
                        <span className="text-xs">{amenity?.label}</span>
                      </div>
                    }
                    checked={localFilters?.amenities?.includes(amenity?.id)}
                    onChange={(e) => handleAmenityChange(amenity?.id, e?.target?.checked)}
                    size="sm"
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3 mt-8 pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={handleResetFilters}
            className="flex-1"
          >
            Réinitialiser
          </Button>
          <Button
            variant="default"
            onClick={handleApplyFilters}
            className="flex-1"
          >
            Appliquer
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;