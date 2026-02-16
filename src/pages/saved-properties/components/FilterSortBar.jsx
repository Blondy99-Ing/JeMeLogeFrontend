import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterSortBar = ({ 
  onSortChange, 
  onFilterChange, 
  onSearchChange, 
  totalProperties,
  selectedCount,
  onToggleComparison,
  showComparison
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('savedDate');
  const [filterType, setFilterType] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [showFilters, setShowFilters] = useState(false);

  const sortOptions = [
    { value: 'savedDate', label: 'Date d\'ajout (récent)' },
    { value: 'savedDate_asc', label: 'Date d\'ajout (ancien)' },
    { value: 'price_asc', label: 'Prix (croissant)' },
    { value: 'price_desc', label: 'Prix (décroissant)' },
    { value: 'location', label: 'Localisation (A-Z)' },
    { value: 'surface_desc', label: 'Surface (plus grand)' },
    { value: 'surface_asc', label: 'Surface (plus petit)' }
  ];

  const typeOptions = [
    { value: 'all', label: 'Tous les types' },
    { value: 'apartment', label: 'Appartement' },
    { value: 'house', label: 'Maison' },
    { value: 'studio', label: 'Studio' },
    { value: 'loft', label: 'Loft' },
    { value: 'room', label: 'Chambre' }
  ];

  const handleSortChange = (value) => {
    setSortBy(value);
    onSortChange(value);
  };

  const handleFilterTypeChange = (value) => {
    setFilterType(value);
    onFilterChange({ type: value, priceRange });
  };

  const handlePriceRangeChange = (field, value) => {
    const newRange = { ...priceRange, [field]: value };
    setPriceRange(newRange);
    onFilterChange({ type: filterType, priceRange: newRange });
  };

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    onSearchChange(value);
  };

  const clearFilters = () => {
    setFilterType('all');
    setPriceRange({ min: '', max: '' });
    setSearchQuery('');
    onFilterChange({ type: 'all', priceRange: { min: '', max: '' } });
    onSearchChange('');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6 shadow-subtle">
      {/* Top Row - Search and Main Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
        <div className="flex-1 max-w-md">
          <Input
            type="search"
            placeholder="Rechercher dans mes favoris..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full"
          />
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Heart" size={16} />
            <span>{totalProperties} bien{totalProperties > 1 ? 's' : ''} sauvegardé{totalProperties > 1 ? 's' : ''}</span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            iconName={showFilters ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            iconSize={14}
          >
            Filtres
          </Button>

          <Button
            variant={showComparison ? "default" : "outline"}
            size="sm"
            onClick={onToggleComparison}
            iconName="GitCompare"
            iconPosition="left"
            iconSize={14}
          >
            Comparer
          </Button>
        </div>
      </div>
      {/* Expandable Filters */}
      {showFilters && (
        <div className="border-t border-border pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Select
              label="Trier par"
              options={sortOptions}
              value={sortBy}
              onChange={handleSortChange}
            />

            <Select
              label="Type de bien"
              options={typeOptions}
              value={filterType}
              onChange={handleFilterTypeChange}
            />

            <Input
              label="Prix minimum (€)"
              type="number"
              placeholder="Ex: 500"
              value={priceRange?.min}
              onChange={(e) => handlePriceRangeChange('min', e?.target?.value)}
            />

            <Input
              label="Prix maximum (€)"
              type="number"
              placeholder="Ex: 1500"
              value={priceRange?.max}
              onChange={(e) => handlePriceRangeChange('max', e?.target?.value)}
            />
          </div>

          <div className="flex justify-end mt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              iconName="X"
              iconPosition="left"
              iconSize={14}
            >
              Effacer les filtres
            </Button>
          </div>
        </div>
      )}
      {/* Comparison Mode Indicator */}
      {showComparison && (
        <div className="border-t border-border pt-4 mt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="GitCompare" size={16} className="text-primary" />
              <span className="font-body text-sm text-primary">
                Mode comparaison activé - {selectedCount} bien{selectedCount > 1 ? 's' : ''} sélectionné{selectedCount > 1 ? 's' : ''}
              </span>
            </div>
            {selectedCount > 1 && (
              <Button
                variant="default"
                size="sm"
                iconName="Eye"
                iconPosition="left"
                iconSize={14}
              >
                Comparer ({selectedCount})
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterSortBar;