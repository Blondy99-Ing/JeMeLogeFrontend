import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityCard = ({ activities, userRole, onViewAll }) => {
  const getActivityIcon = (type) => {
    const iconMap = {
      search: 'Search',
      favorite: 'Heart',
      message: 'MessageCircle',
      inquiry: 'Mail',
      listing: 'Building2',
      view: 'Eye'
    };
    return iconMap?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colorMap = {
      search: 'text-accent',
      favorite: 'text-error',
      message: 'text-success',
      inquiry: 'text-warning',
      listing: 'text-primary',
      view: 'text-muted-foreground'
    };
    return colorMap?.[type] || 'text-muted-foreground';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'À l\'instant';
    if (diffInMinutes < 60) return `Il y a ${diffInMinutes} min`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `Il y a ${diffInHours}h`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `Il y a ${diffInDays}j`;
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-semibold text-foreground">
            Activité récente
          </h3>
          <Button variant="ghost" size="sm" onClick={onViewAll}>
            Voir tout
            <Icon name="ArrowRight" size={16} className="ml-1" />
          </Button>
        </div>
      </div>
      <div className="p-6">
        {activities?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Activity" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="font-body text-muted-foreground">
              Aucune activité récente
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {activities?.map((activity) => (
              <div key={activity?.id} className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg bg-muted ${getActivityColor(activity?.type)}`}>
                  <Icon name={getActivityIcon(activity?.type)} size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm text-foreground">
                    {activity?.description}
                  </p>
                  <p className="font-caption text-xs text-muted-foreground mt-1">
                    {formatTimeAgo(activity?.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityCard;