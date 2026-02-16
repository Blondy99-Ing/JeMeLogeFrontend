import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = ({ notifications, onMarkAsRead, onMarkAllAsRead }) => {
  const [isExpanded, setIsExpanded] = useState(false);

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

  const getNotificationIcon = (type) => {
    const iconMap = {
      message: 'MessageCircle',
      inquiry: 'Mail',
      system: 'Bell',
      update: 'Info',
      warning: 'AlertTriangle',
      success: 'CheckCircle'
    };
    return iconMap?.[type] || 'Bell';
  };

  const getNotificationColor = (type, priority) => {
    if (priority === 'high') return 'text-error bg-error/10';
    
    const colorMap = {
      message: 'text-accent bg-accent/10',
      inquiry: 'text-warning bg-warning/10',
      system: 'text-primary bg-primary/10',
      update: 'text-accent bg-accent/10',
      warning: 'text-warning bg-warning/10',
      success: 'text-success bg-success/10'
    };
    return colorMap?.[type] || 'text-muted-foreground bg-muted';
  };

  const unreadCount = notifications?.filter(n => !n?.read)?.length;
  const displayNotifications = isExpanded ? notifications : notifications?.slice(0, 3);

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-semibold text-foreground flex items-center space-x-2">
            <div className="relative">
              <Icon name="Bell" size={20} className="text-primary" />
              {unreadCount > 0 && (
                <div className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center animate-pulse-gentle">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </div>
              )}
            </div>
            <span>Notifications</span>
          </h3>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={onMarkAllAsRead}>
              Tout marquer lu
            </Button>
          )}
        </div>
      </div>
      <div className="p-6">
        {notifications?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Bell" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="font-body text-muted-foreground">
              Aucune notification
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {displayNotifications?.map((notification) => (
                <div
                  key={notification?.id}
                  className={`flex items-start space-x-3 p-3 rounded-lg transition-colors duration-200 ${
                    !notification?.read ? 'bg-muted/30' : 'hover:bg-muted/20'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${getNotificationColor(notification?.type, notification?.priority)}`}>
                    <Icon name={getNotificationIcon(notification?.type)} size={16} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className={`font-body text-sm ${!notification?.read ? 'font-semibold text-foreground' : 'text-foreground'}`}>
                        {notification?.title}
                      </h4>
                      <span className="font-caption text-xs text-muted-foreground flex-shrink-0 ml-2">
                        {formatTimeAgo(notification?.timestamp)}
                      </span>
                    </div>
                    
                    <p className="font-body text-sm text-muted-foreground">
                      {notification?.message}
                    </p>
                    
                    {!notification?.read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onMarkAsRead(notification?.id)}
                        className="mt-2 text-xs"
                      >
                        Marquer comme lu
                      </Button>
                    )}
                  </div>
                  
                  {!notification?.read && (
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                  )}
                </div>
              ))}
            </div>
            
            {notifications?.length > 3 && (
              <div className="mt-4 text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {isExpanded ? 'Voir moins' : `Voir ${notifications?.length - 3} de plus`}
                  <Icon 
                    name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
                    size={16} 
                    className="ml-1" 
                  />
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default NotificationCenter;