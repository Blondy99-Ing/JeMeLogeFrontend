import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SearchHeader = ({ 
  searchQuery, 
  onSearchChange, 
  resultsCount, 
  sortBy, 
  onSortChange, 
  viewMode, 
  onViewModeChange,
  onToggleFilters,
  isLoading = false 
}) => {
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  const sortOptions = [
    { value: 'relevance', label: 'Pertinence', icon: 'Target' },
    { value: 'price_asc', label: 'Prix croissant', icon: 'ArrowUp' },
    { value: 'price_desc', label: 'Prix décroissant', icon: 'ArrowDown' },
    { value: 'date_desc', label: 'Plus récent', icon: 'Clock' },
    { value: 'surface_desc', label: 'Surface décroissante', icon: 'Square' }
  ];

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    onSearchChange(localSearchQuery);
  };

  const handleQuickSearch = (query) => {
    setLocalSearchQuery(query);
    onSearchChange(query);
  };

  const quickSearchTerms = [
    'Paris centre',
    'Studio meublé',
    'Appartement 2 pièces',
    'Maison avec jardin',
    'Colocation étudiante'
  ];

  const formatResultsCount = (count) => {
    return new Intl.NumberFormat('fr-FR')?.format(count);
  };

  return (
    <div className="bg-card border-b border-border">
      <div className="p-4 lg:p-6">
        {/* Main Search Bar */}
        <form onSubmit={handleSearchSubmit} className="mb-4">
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <Input
                type="search"
                placeholder="Rechercher par ville, quartier, type de bien..."
                value={localSearchQuery}
                onChange={(e) => setLocalSearchQuery(e?.target?.value)}
                className="pr-12"
              />
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2"
              >
                <Icon name="Search" size={16} />
              </Button>
            </div>
            
            {/* Mobile Filter Toggle */}
            <Button
              variant="outline"
              onClick={onToggleFilters}
              className="lg:hidden"
              iconName="SlidersHorizontal"
              iconPosition="left"
              iconSize={16}
            >
              Filtres
            </Button>
          </div>
        </form>

        {/* Quick Search Terms */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="font-body text-sm text-muted-foreground mr-2">
            Recherches populaires:
          </span>
          {quickSearchTerms?.map((term) => (
            <Button
              key={term}
              variant="ghost"
              size="sm"
              onClick={() => handleQuickSearch(term)}
              className="text-xs h-7 px-2 text-muted-foreground hover:text-primary"
            >
              {term}
            </Button>
          ))}
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          {/* Results Count */}
          <div className="flex items-center space-x-2">
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin">
                  <Icon name="Loader2" size={16} className="text-muted-foreground" />
                </div>
                <span className="font-body text-sm text-muted-foreground">
                  Recherche en cours...
                </span>
              </div>
            ) : (
              <>
                <Icon name="Search" size={16} className="text-muted-foreground" />
                <span className="font-body text-sm text-foreground">
                  <span className="font-semibold">{formatResultsCount(resultsCount)}</span>
                  {' '}bien{resultsCount > 1 ? 's' : ''} trouvé{resultsCount > 1 ? 's' : ''}
                </span>
              </>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-3">
            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e?.target?.value)}
                className="appearance-none bg-card border border-border rounded-lg px-3 py-2 pr-8 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              >
                {sortOptions?.map((option) => (
                  <option key={option?.value} value={option?.value}>
                    {option?.label}
                  </option>
                ))}
              </select>
              <Icon 
                name="ChevronDown" 
                size={14} 
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" 
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-muted rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewModeChange('grid')}
                className="h-8 px-3"
              >
                <Icon name="Grid3X3" size={14} />
                <span className="ml-1 hidden sm:inline">Grille</span>
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewModeChange('list')}
                className="h-8 px-3"
              >
                <Icon name="List" size={14} />
                <span className="ml-1 hidden sm:inline">Liste</span>
              </Button>
              <Button
                variant={viewMode === 'map' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewModeChange('map')}
                className="h-8 px-3"
              >
                <Icon name="Map" size={14} />
                <span className="ml-1 hidden sm:inline">Carte</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchHeader;