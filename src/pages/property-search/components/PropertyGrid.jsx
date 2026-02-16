import React from 'react';
import PropertyCard from './PropertyCard';
import PropertyListItem from './PropertyListItem';
import MapView from './MapView';
import LoadingSkeleton from './LoadingSkeleton';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';



const PropertyGrid = ({ 
  properties, 
  viewMode, 
  isLoading, 
  favorites, 
  onToggleFavorite,
  onLoadMore,
  hasMore = false
}) => {
  if (isLoading && properties?.length === 0) {
    return <LoadingSkeleton viewMode={viewMode} />;
  }

  if (properties?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
          Aucun bien trouvé
        </h3>
        <p className="font-body text-muted-foreground text-center max-w-md">
          Essayez de modifier vos critères de recherche ou d'élargir votre zone géographique pour trouver plus de biens.
        </p>
      </div>
    );
  }

  if (viewMode === 'map') {
    return (
      <MapView 
        properties={properties}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {properties?.map((property) => (
          <PropertyListItem
            key={property?.id}
            property={property}
            isFavorite={favorites?.includes(property?.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
        {/* Load More Button */}
        {hasMore && (
          <div className="flex justify-center pt-8">
            <Button
              variant="outline"
              onClick={onLoadMore}
              loading={isLoading}
              iconName="ChevronDown"
              iconPosition="right"
            >
              Charger plus de biens
            </Button>
          </div>
        )}
      </div>
    );
  }

  // Grid view (default)
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {properties?.map((property) => (
          <PropertyCard
            key={property?.id}
            property={property}
            isFavorite={favorites?.includes(property?.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
        
        {/* Loading cards for infinite scroll */}
        {isLoading && (
          <>
            {[...Array(6)]?.map((_, index) => (
              <div key={`loading-${index}`} className="animate-pulse">
                <div className="bg-muted rounded-lg h-48 mb-4"></div>
                <div className="space-y-2">
                  <div className="bg-muted h-4 rounded w-3/4"></div>
                  <div className="bg-muted h-4 rounded w-1/2"></div>
                  <div className="bg-muted h-4 rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
      {/* Load More Button */}
      {hasMore && !isLoading && (
        <div className="flex justify-center pt-8">
          <Button
            variant="outline"
            onClick={onLoadMore}
            iconName="ChevronDown"
            iconPosition="right"
          >
            Charger plus de biens
          </Button>
        </div>
      )}
    </div>
  );
};

export default PropertyGrid;