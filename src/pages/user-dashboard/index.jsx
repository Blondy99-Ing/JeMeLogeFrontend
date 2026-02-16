import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import WelcomeCard from './components/WelcomeCard';
import StatsCard from './components/StatsCard';
import ActivityCard from './components/ActivityCard';
import SavedPropertiesCard from './components/SavedPropertiesCard';
import MessagesCard from './components/MessagesCard';
import PropertyManagementCard from './components/PropertyManagementCard';
import RecommendationsCard from './components/RecommendationsCard';
import NotificationCenter from './components/NotificationCenter';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState('seeker'); // 'seeker' or 'landlord'
  const [userName, setUserName] = useState('Marie Dubois');

  // Mock data for property seeker
  const seekerStats = [
    { title: 'Recherches sauvegardées', value: 5, icon: 'Search', color: 'accent', trend: 'up', trendValue: '+2' },
    { title: 'Biens favoris', value: 12, icon: 'Heart', color: 'success', trend: 'up', trendValue: '+3' },
    { title: 'Messages actifs', value: 8, icon: 'MessageCircle', color: 'warning', trend: 'stable', trendValue: '0' },
    { title: 'Visites planifiées', value: 3, icon: 'Calendar', color: 'primary', trend: 'up', trendValue: '+1' }
  ];

  // Mock data for landlord
  const landlordStats = [
    { title: 'Biens actifs', value: 7, icon: 'Building2', color: 'primary', trend: 'up', trendValue: '+1' },
    { title: 'Demandes ce mois', value: 24, icon: 'Mail', color: 'warning', trend: 'up', trendValue: '+8' },
    { title: 'Taux d\'occupation', value: 85, icon: 'TrendingUp', color: 'success', trend: 'up', trendValue: '+5%' },
    { title: 'Revenus mensuels', value: 4200, icon: 'Euro', color: 'accent', trend: 'up', trendValue: '+€200' }
  ];

  const [activities] = useState([
    {
      id: 1,
      type: 'search',
      description: 'Nouvelle recherche pour "Appartement 2 pièces Lyon"',
      timestamp: new Date(Date.now() - 300000) // 5 minutes ago
    },
    {
      id: 2,
      type: 'favorite',
      description: 'Bien ajouté aux favoris: Appartement T3 Bellecour',
      timestamp: new Date(Date.now() - 1800000) // 30 minutes ago
    },
    {
      id: 3,
      type: 'message',
      description: 'Nouveau message de Jean Dupont concernant l\'appartement rue de la République',
      timestamp: new Date(Date.now() - 3600000) // 1 hour ago
    },
    {
      id: 4,
      type: 'inquiry',
      description: 'Demande de visite envoyée pour le studio Croix-Rousse',
      timestamp: new Date(Date.now() - 7200000) // 2 hours ago
    }
  ]);

  const [savedProperties] = useState([
    {
      id: 1,
      title: 'Appartement T3 lumineux - Bellecour',
      location: 'Lyon 2ème, Rhône',
      price: 1200,
      bedrooms: 3,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Studio moderne - Croix-Rousse',
      location: 'Lyon 4ème, Rhône',
      price: 650,
      bedrooms: 1,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Maison avec jardin - Villeurbanne',
      location: 'Villeurbanne, Rhône',
      price: 1800,
      bedrooms: 4,
      image: 'https://images.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'Loft industriel - Confluence',
      location: 'Lyon 2ème, Rhône',
      price: 1500,
      bedrooms: 2,
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop'
    }
  ]);

  const [conversations] = useState([
    {
      id: 1,
      contact: 'Jean Dupont',
      lastMessage: {
        content: 'Bonjour, l\'appartement est-il toujours disponible pour une visite cette semaine ?',
        timestamp: new Date(Date.now() - 900000) // 15 minutes ago
      },
      property: 'Appartement T3 Bellecour',
      unread: 2
    },
    {
      id: 2,
      contact: 'Sophie Martin',
      lastMessage: {
        content: 'Merci pour les informations. Je confirme ma visite pour demain à 14h.',
        timestamp: new Date(Date.now() - 3600000) // 1 hour ago
      },
      property: 'Studio Croix-Rousse',
      unread: 0
    },
    {
      id: 3,
      contact: 'Pierre Leroy',
      lastMessage: {
        content: 'Pourriez-vous m\'envoyer plus de photos de la cuisine ?',
        timestamp: new Date(Date.now() - 7200000) // 2 hours ago
      },
      property: 'Maison Villeurbanne',
      unread: 1
    }
  ]);

  const [landlordProperties] = useState([
    {
      id: 1,
      title: 'Appartement T3 - Centre ville',
      location: 'Lyon 1er, Rhône',
      price: 1300,
      status: 'available',
      views: 156,
      inquiries: 8,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Studio rénové - Part-Dieu',
      location: 'Lyon 3ème, Rhône',
      price: 750,
      status: 'rented',
      views: 89,
      inquiries: 12,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Duplex avec terrasse - Presqu\'île',
      location: 'Lyon 2ème, Rhône',
      price: 1650,
      status: 'pending',
      views: 203,
      inquiries: 15,
      image: 'https://images.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg?w=400&h=300&fit=crop'
    }
  ]);

  const [recommendations] = useState([
    {
      id: 1,
      title: 'Appartement T2 - Vieux Lyon',
      location: 'Lyon 5ème, Rhône',
      price: 950,
      bedrooms: 2,
      bathrooms: 1,
      isNew: true,
      matchReason: 'Correspond à vos critères de recherche',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Studio avec balcon - Guillotière',
      location: 'Lyon 7ème, Rhône',
      price: 680,
      bedrooms: 1,
      bathrooms: 1,
      isNew: false,
      matchReason: 'Dans votre budget préféré',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'T3 avec parking - Monplaisir',
      location: 'Lyon 8ème, Rhône',
      price: 1150,
      bedrooms: 3,
      bathrooms: 2,
      isNew: true,
      matchReason: 'Quartier recherché récemment',
      image: 'https://images.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg?w=400&h=300&fit=crop'
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'message',
      title: 'Nouveau message',
      message: 'Jean Dupont vous a envoyé un message concernant l\'appartement T3 Bellecour',
      timestamp: new Date(Date.now() - 600000), // 10 minutes ago
      read: false,
      priority: 'normal'
    },
    {
      id: 2,
      type: 'inquiry',
      title: 'Nouvelle demande de visite',
      message: 'Sophie Martin souhaite visiter votre studio Croix-Rousse demain à 14h',
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      read: false,
      priority: 'high'
    },
    {
      id: 3,
      type: 'system',
      title: 'Mise à jour de profil',
      message: 'Votre profil a été mis à jour avec succès',
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      read: true,
      priority: 'normal'
    },
    {
      id: 4,
      type: 'success',
      title: 'Bien publié',
      message: 'Votre annonce "Appartement T3 Centre ville" est maintenant en ligne',
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      read: true,
      priority: 'normal'
    },
    {
      id: 5,
      type: 'warning',
      title: 'Document expiré',
      message: 'Votre certificat de propriété expire dans 30 jours',
      timestamp: new Date(Date.now() - 86400000), // 1 day ago
      read: false,
      priority: 'high'
    }
  ]);

  const handleQuickAction = () => {
    if (userRole === 'landlord') {
      navigate('/property-management?action=add');
    } else {
      navigate('/property-search');
    }
  };

  const handleViewAllActivities = () => {
    navigate('/user-dashboard?tab=activity');
  };

  const handleViewAllSaved = () => {
    navigate('/saved-properties');
  };

  const handleViewAllMessages = () => {
    navigate('/messages');
  };

  const handleViewAllProperties = () => {
    navigate('/property-management');
  };

  const handleAddProperty = () => {
    navigate('/property-management?action=add');
  };

  const handleViewAllRecommendations = () => {
    navigate('/property-search?recommended=true');
  };

  const handleMarkAsRead = (notificationId) => {
    setNotifications(prev => 
      prev?.map(notification => 
        notification?.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => 
      prev?.map(notification => ({ ...notification, read: true }))
    );
  };

  const currentStats = userRole === 'landlord' ? landlordStats : seekerStats;

  useEffect(() => {
    // Simulate user role detection from auth context
    const role = localStorage.getItem('userRole') || 'seeker';
    const name = localStorage.getItem('userName') || 'Marie Dubois';
    setUserRole(role);
    setUserName(name);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <Breadcrumb />
          
          {/* Welcome Section */}
          <div className="mb-8">
            <WelcomeCard 
              userName={userName}
              userRole={userRole}
              onQuickAction={handleQuickAction}
            />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {currentStats?.map((stat, index) => (
              <StatsCard
                key={index}
                title={stat?.title}
                value={stat?.value}
                icon={stat?.icon}
                color={stat?.color}
                trend={stat?.trend}
                trendValue={stat?.trendValue}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Activity Card */}
              <ActivityCard
                activities={activities}
                userRole={userRole}
                onViewAll={handleViewAllActivities}
              />

              {/* Role-specific Cards */}
              {userRole === 'seeker' ? (
                <>
                  <SavedPropertiesCard
                    properties={savedProperties}
                    onViewAll={handleViewAllSaved}
                  />
                  <RecommendationsCard
                    recommendations={recommendations}
                    onViewAll={handleViewAllRecommendations}
                  />
                </>
              ) : (
                <PropertyManagementCard
                  properties={landlordProperties}
                  onViewAll={handleViewAllProperties}
                  onAddProperty={handleAddProperty}
                />
              )}
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Messages Card */}
              <MessagesCard
                conversations={conversations}
                onViewAll={handleViewAllMessages}
              />

              {/* Notifications */}
              <NotificationCenter
                notifications={notifications}
                onMarkAsRead={handleMarkAsRead}
                onMarkAllAsRead={handleMarkAllAsRead}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;