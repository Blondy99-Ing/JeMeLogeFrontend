import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PropertyFilters = ({ 
  searchQuery, 
  setSearchQuery, 
  statusFilter, 
  setStatusFilter, 
  typeFilter, 
  setTypeFilter,
  sortBy,
  setSortBy,
  onClearFilters 
}) => {
  const statusOptions = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'Disponible', label: 'Disponible' },
    { value: 'Loué', label: 'Loué' },
    { value: 'En attente', label: 'En attente' }
  ];

  const typeOptions = [
    { value: 'all', label: 'Tous les types' },
    { value: 'Appartement', label: 'Appartement' },
    { value: 'Maison', label: 'Maison' },
    { value: 'Studio', label: 'Studio' },
    { value: 'Loft', label: 'Loft' },
    { value: 'Duplex', label: 'Duplex' }
  ];

  const sortOptions = [
    { value: 'publishedDate-desc', label: 'Plus récent' },
    { value: 'publishedDate-asc', label: 'Plus ancien' },
    { value: 'price-desc', label: 'Prix décroissant' },
    { value: 'price-asc', label: 'Prix croissant' },
    { value: 'views-desc', label: 'Plus vues' },
    { value: 'title-asc', label: 'Nom A-Z' }
  ];

  const hasActiveFilters = searchQuery || statusFilter !== 'all' || typeFilter !== 'all' || sortBy !== 'publishedDate-desc';

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6 shadow-subtle">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
        {/* Search */}
        <div className="flex-1 lg:max-w-md">
          <div className="relative">
            <Input
              type="search"
              placeholder="Rechercher dans mes biens..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="pl-10"
            />
            <Icon 
              name="Search" 
              size={16} 
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={setStatusFilter}
            placeholder="Statut"
            className="sm:w-40"
          />
          
          <Select
            options={typeOptions}
            value={typeFilter}
            onChange={setTypeFilter}
            placeholder="Type"
            className="sm:w-40"
          />
          
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
            placeholder="Trier par"
            className="sm:w-44"
          />

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
              iconSize={14}
              className="sm:w-auto"
            >
              Effacer
            </Button>
          )}
        </div>
      </div>
      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-border">
          <span className="text-sm text-muted-foreground">Filtres actifs:</span>
          
          {searchQuery && (
            <span className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
              <Icon name="Search" size={12} className="mr-1" />
              "{searchQuery}"
            </span>
          )}
          
          {statusFilter !== 'all' && (
            <span className="inline-flex items-center px-2 py-1 bg-accent/10 text-accent rounded-full text-xs">
              <Icon name="Filter" size={12} className="mr-1" />
              {statusOptions?.find(opt => opt?.value === statusFilter)?.label}
            </span>
          )}
          
          {typeFilter !== 'all' && (
            <span className="inline-flex items-center px-2 py-1 bg-secondary/10 text-secondary-foreground rounded-full text-xs">
              <Icon name="Building" size={12} className="mr-1" />
              {typeOptions?.find(opt => opt?.value === typeFilter)?.label}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default PropertyFilters;