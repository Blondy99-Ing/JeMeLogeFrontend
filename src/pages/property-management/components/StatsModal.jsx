import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const StatsModal = ({ property, onClose }) => {
  if (!property) return null;

  const viewsData = [
    { date: '01/09', views: 45 },
    { date: '02/09', views: 52 },
    { date: '03/09', views: 38 },
    { date: '04/09', views: 67 },
    { date: '05/09', views: 71 }
  ];

  const inquiriesData = [
    { date: '01/09', inquiries: 3 },
    { date: '02/09', inquiries: 5 },
    { date: '03/09', inquiries: 2 },
    { date: '04/09', inquiries: 8 },
    { date: '05/09', inquiries: 6 }
  ];

  const sourceData = [
    { name: 'Recherche directe', value: 45, color: '#3498DB' },
    { name: 'Réseaux sociaux', value: 25, color: '#E8B04B' },
    { name: 'Recommandations', value: 20, color: '#27AE60' },
    { name: 'Autres', value: 10, color: '#E74C3C' }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  const formatViews = (views) => {
    return new Intl.NumberFormat('fr-FR')?.format(views);
  };

  const stats = [
    {
      label: 'Vues totales',
      value: formatViews(property?.views),
      icon: 'Eye',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Demandes reçues',
      value: '24',
      icon: 'MessageCircle',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      label: 'Favoris',
      value: '12',
      icon: 'Heart',
      color: 'text-error',
      bgColor: 'bg-error/10'
    },
    {
      label: 'Taux de conversion',
      value: '8.5%',
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg shadow-elevated w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="font-heading font-bold text-xl text-card-foreground">
              Statistiques du bien
            </h2>
            <p className="text-muted-foreground mt-1 truncate">
              {property?.title}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          />
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats?.map((stat, index) => (
              <div key={index} className="bg-muted/30 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
                    <Icon name={stat?.icon} size={20} className={stat?.color} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-card-foreground">{stat?.value}</p>
                    <p className="text-sm text-muted-foreground">{stat?.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Views Chart */}
            <div className="bg-muted/30 rounded-lg p-4">
              <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
                Vues par jour (5 derniers jours)
              </h3>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={viewsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="date" 
                      stroke="var(--color-muted-foreground)"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="var(--color-muted-foreground)"
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-popover)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="views" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Inquiries Chart */}
            <div className="bg-muted/30 rounded-lg p-4">
              <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
                Demandes par jour
              </h3>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={inquiriesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="date" 
                      stroke="var(--color-muted-foreground)"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="var(--color-muted-foreground)"
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-popover)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="inquiries" 
                      stroke="var(--color-accent)" 
                      strokeWidth={3}
                      dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Traffic Sources */}
            <div className="bg-muted/30 rounded-lg p-4">
              <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
                Sources de trafic
              </h3>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sourceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {sourceData?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry?.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-popover)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {sourceData?.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item?.color }}
                      />
                      <span className="text-sm text-card-foreground">{item?.name}</span>
                    </div>
                    <span className="text-sm font-medium text-card-foreground">
                      {item?.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="bg-muted/30 rounded-lg p-4">
              <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
                Métriques de performance
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Temps moyen sur la page</span>
                  <span className="font-medium text-card-foreground">2m 34s</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Taux de rebond</span>
                  <span className="font-medium text-card-foreground">32%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pages vues par session</span>
                  <span className="font-medium text-card-foreground">2.8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Partages</span>
                  <span className="font-medium text-card-foreground">15</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Appels téléphoniques</span>
                  <span className="font-medium text-card-foreground">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Demandes de visite</span>
                  <span className="font-medium text-card-foreground">12</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-8 bg-muted/30 rounded-lg p-4">
            <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
              Activité récente
            </h3>
            <div className="space-y-3">
              {[
                { action: 'Nouvelle demande de visite', user: 'Marie Dubois', time: 'Il y a 2h', icon: 'Calendar' },
                { action: 'Ajouté aux favoris', user: 'Pierre Martin', time: 'Il y a 4h', icon: 'Heart' },
                { action: 'Message reçu', user: 'Sophie Laurent', time: 'Il y a 6h', icon: 'MessageCircle' },
                { action: 'Partage sur les réseaux', user: 'Anonyme', time: 'Il y a 1j', icon: 'Share2' },
                { action: 'Appel téléphonique', user: 'Jean Dupont', time: 'Il y a 1j', icon: 'Phone' }
              ]?.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 py-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name={activity?.icon} size={14} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-card-foreground">
                      {activity?.action}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity?.user} • {activity?.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsModal;