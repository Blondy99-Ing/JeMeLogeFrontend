import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PropertyTable = ({ properties, onEdit, onStats, onManage }) => {
  const [sortField, setSortField] = useState('publishedDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [expandedRow, setExpandedRow] = useState(null);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })?.format(new Date(date));
  };

  const formatViews = (views) => {
    return new Intl.NumberFormat('fr-FR')?.format(views);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Disponible':
        return 'bg-success text-success-foreground';
      case 'Loué':
        return 'bg-error text-error-foreground';
      case 'En attente':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedProperties = [...properties]?.sort((a, b) => {
    let aValue = a?.[sortField];
    let bValue = b?.[sortField];

    if (sortField === 'publishedDate') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const toggleRowExpansion = (propertyId) => {
    setExpandedRow(expandedRow === propertyId ? null : propertyId);
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return (
      <Icon
        name={sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown'}
        size={14}
        className="text-primary"
      />
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="text-left py-3 px-4 font-body font-semibold text-sm text-muted-foreground">
                Bien
              </th>
              <th className="text-left py-3 px-4 font-body font-semibold text-sm text-muted-foreground">
                <button
                  onClick={() => handleSort('price')}
                  className="flex items-center space-x-1 hover:text-primary transition-colors"
                >
                  <span>Prix</span>
                  <SortIcon field="price" />
                </button>
              </th>
              <th className="text-left py-3 px-4 font-body font-semibold text-sm text-muted-foreground">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 hover:text-primary transition-colors"
                >
                  <span>Statut</span>
                  <SortIcon field="status" />
                </button>
              </th>
              <th className="text-left py-3 px-4 font-body font-semibold text-sm text-muted-foreground">
                <button
                  onClick={() => handleSort('publishedDate')}
                  className="flex items-center space-x-1 hover:text-primary transition-colors"
                >
                  <span>Publication</span>
                  <SortIcon field="publishedDate" />
                </button>
              </th>
              <th className="text-left py-3 px-4 font-body font-semibold text-sm text-muted-foreground">
                <button
                  onClick={() => handleSort('views')}
                  className="flex items-center space-x-1 hover:text-primary transition-colors"
                >
                  <span>Vues</span>
                  <SortIcon field="views" />
                </button>
              </th>
              <th className="text-right py-3 px-4 font-body font-semibold text-sm text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedProperties?.map((property) => (
              <tr key={property?.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-16 h-12 overflow-hidden rounded-lg flex-shrink-0">
                      <Image
                        src={property?.images?.[0]}
                        alt={property?.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-body font-medium text-card-foreground truncate">
                        {property?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground truncate">
                        {property?.location}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="font-body font-semibold text-primary">
                    {formatPrice(property?.price)}/mois
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(property?.status)}`}>
                    {property?.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-muted-foreground">
                    {formatDate(property?.publishedDate)}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Icon name="Eye" size={14} className="mr-1" />
                    <span>{formatViews(property?.views)}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(property?.id)}
                      iconName="Edit"
                      iconSize={14}
                    >
                      Modifier
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onStats(property?.id)}
                      iconName="BarChart3"
                      iconSize={14}
                    >
                      Stats
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onManage(property?.id)}
                      iconName="Settings"
                      iconSize={14}
                    >
                      Gérer
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden">
        {sortedProperties?.map((property) => (
          <div key={property?.id} className="border-b border-border last:border-b-0">
            <div className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-20 h-16 overflow-hidden rounded-lg flex-shrink-0">
                  <Image
                    src={property?.images?.[0]}
                    alt={property?.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-body font-medium text-card-foreground truncate">
                        {property?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground truncate">
                        {property?.location}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleRowExpansion(property?.id)}
                      iconName={expandedRow === property?.id ? "ChevronUp" : "ChevronDown"}
                      iconSize={16}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-body font-semibold text-primary">
                      {formatPrice(property?.price)}/mois
                    </span>
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(property?.status)}`}>
                      {property?.status}
                    </span>
                  </div>
                </div>
              </div>
              
              {expandedRow === property?.id && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Publication</p>
                      <p className="text-sm font-medium">{formatDate(property?.publishedDate)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Vues</p>
                      <p className="text-sm font-medium">{formatViews(property?.views)}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(property?.id)}
                      iconName="Edit"
                      iconPosition="left"
                      iconSize={14}
                      className="flex-1"
                    >
                      Modifier
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onStats(property?.id)}
                      iconName="BarChart3"
                      iconPosition="left"
                      iconSize={14}
                      className="flex-1"
                    >
                      Stats
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onManage(property?.id)}
                      iconName="Settings"
                      iconPosition="left"
                      iconSize={14}
                      className="flex-1"
                    >
                      Gérer
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertyTable;