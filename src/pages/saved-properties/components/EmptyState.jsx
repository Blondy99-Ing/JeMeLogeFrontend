import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const EmptyState = ({ hasFilters, onClearFilters }) => {
  const navigate = useNavigate();

  if (hasFilters) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="font-heading font-semibold text-xl text-card-foreground mb-2">
          Aucun résultat trouvé
        </h3>
        <p className="font-body text-muted-foreground mb-6 max-w-md mx-auto">
          Aucun bien sauvegardé ne correspond à vos critères de recherche. Essayez de modifier vos filtres.
        </p>
        <Button
          variant="outline"
          onClick={onClearFilters}
          iconName="X"
          iconPosition="left"
          iconSize={16}
        >
          Effacer les filtres
        </Button>
      </div>
    );
  }

  return (
    <div className="text-center py-16">
      <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
        <Icon name="Heart" size={32} className="text-muted-foreground" />
      </div>
      <h3 className="font-heading font-semibold text-xl text-card-foreground mb-2">
        Aucun bien sauvegardé
      </h3>
      <p className="font-body text-muted-foreground mb-6 max-w-md mx-auto">
        Vous n'avez pas encore sauvegardé de biens. Parcourez nos annonces et ajoutez vos coups de cœur à vos favoris.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
        <Button
          variant="default"
          onClick={() => navigate('/property-search')}
          iconName="Search"
          iconPosition="left"
          iconSize={16}
        >
          Rechercher des biens
        </Button>
        <Button
          variant="outline"
          onClick={() => navigate('/user-dashboard')}
          iconName="LayoutDashboard"
          iconPosition="left"
          iconSize={16}
        >
          Tableau de bord
        </Button>
      </div>
      
      {/* Tips Section */}
      <div className="mt-12 max-w-2xl mx-auto">
        <h4 className="font-heading font-medium text-lg text-card-foreground mb-4">
          Comment sauvegarder des biens ?
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="Search" size={20} className="text-primary" />
            </div>
            <h5 className="font-body font-medium text-sm text-card-foreground mb-1">
              1. Recherchez
            </h5>
            <p className="font-caption text-xs text-muted-foreground">
              Parcourez les annonces qui vous intéressent
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="Heart" size={20} className="text-primary" />
            </div>
            <h5 className="font-body font-medium text-sm text-card-foreground mb-1">
              2. Sauvegardez
            </h5>
            <p className="font-caption text-xs text-muted-foreground">
              Cliquez sur le cœur pour ajouter aux favoris
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="GitCompare" size={20} className="text-primary" />
            </div>
            <h5 className="font-body font-medium text-sm text-card-foreground mb-1">
              3. Comparez
            </h5>
            <p className="font-caption text-xs text-muted-foreground">
              Comparez vos biens favoris facilement
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;