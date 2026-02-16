import React from 'react';
import Button from '../../../components/ui/Button';


const BulkActionsBar = ({ 
  selectedCount, 
  onCompareSelected, 
  onRemoveSelected, 
  onExportSelected,
  onSelectAll,
  onClearSelection,
  totalProperties
}) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40">
      <div className="bg-card border border-border rounded-lg shadow-elevated p-4 min-w-96">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="font-heading font-semibold text-sm text-primary-foreground">
                {selectedCount}
              </span>
            </div>
            <span className="font-body text-sm text-card-foreground">
              {selectedCount} bien{selectedCount > 1 ? 's' : ''} sélectionné{selectedCount > 1 ? 's' : ''}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {selectedCount < totalProperties && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onSelectAll}
                iconName="CheckSquare"
                iconSize={14}
              >
                Tout sélectionner
              </Button>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={onClearSelection}
              iconName="X"
              iconSize={14}
            >
              Annuler
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-2 mt-4">
          {selectedCount >= 2 && (
            <Button
              variant="default"
              size="sm"
              onClick={onCompareSelected}
              iconName="GitCompare"
              iconPosition="left"
              iconSize={14}
              className="flex-1"
            >
              Comparer
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={onExportSelected}
            iconName="Download"
            iconPosition="left"
            iconSize={14}
            className="flex-1"
          >
            Exporter
          </Button>

          <Button
            variant="destructive"
            size="sm"
            onClick={onRemoveSelected}
            iconName="Trash2"
            iconPosition="left"
            iconSize={14}
            className="flex-1"
          >
            Supprimer
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkActionsBar;