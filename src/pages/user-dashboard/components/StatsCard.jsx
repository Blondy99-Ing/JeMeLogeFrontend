import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsCard = ({ title, value, icon, trend, trendValue, color = 'primary' }) => {
  const colorClasses = {
    primary: 'text-primary bg-primary/10',
    success: 'text-success bg-success/10',
    warning: 'text-warning bg-warning/10',
    accent: 'text-accent bg-accent/10'
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000)?.toFixed(1)?.replace('.', ',') + ' k';
    }
    return num?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-subtle hover:shadow-elevated transition-shadow duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses?.[color]}`}>
          <Icon name={icon} size={24} />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 text-sm ${
            trend === 'up' ? 'text-success' : trend === 'down' ? 'text-error' : 'text-muted-foreground'
          }`}>
            <Icon 
              name={trend === 'up' ? 'TrendingUp' : trend === 'down' ? 'TrendingDown' : 'Minus'} 
              size={16} 
            />
            <span className="font-data">{trendValue}</span>
          </div>
        )}
      </div>
      <div>
        <h3 className="font-heading text-2xl font-bold text-foreground mb-1">
          {formatNumber(value)}
        </h3>
        <p className="font-body text-sm text-muted-foreground">{title}</p>
      </div>
    </div>
  );
};

export default StatsCard;