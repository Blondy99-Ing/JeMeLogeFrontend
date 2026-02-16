import React from 'react';

import Button from '../../../components/ui/Button';

const WelcomeCard = ({ userName, userRole, onQuickAction }) => {
  const getGreeting = () => {
    const hour = new Date()?.getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  const getQuickActionText = () => {
    return userRole === 'landlord' ? 'Ajouter un bien' : 'Nouvelle recherche';
  };

  const getQuickActionIcon = () => {
    return userRole === 'landlord' ? 'Plus' : 'Search';
  };

  return (
    <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-white shadow-elevated">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold mb-2">
            {getGreeting()}, {userName}!
          </h1>
          <p className="text-white/80 font-body">
            {userRole === 'landlord' ?'Gérez vos biens et suivez vos demandes' :'Trouvez votre logement idéal aujourd\'hui'
            }
          </p>
        </div>
        <div className="hidden sm:block">
          <Button
            variant="secondary"
            onClick={onQuickAction}
            iconName={getQuickActionIcon()}
            iconPosition="left"
            className="shadow-subtle"
          >
            {getQuickActionText()}
          </Button>
        </div>
      </div>
      
      {/* Mobile Quick Action */}
      <div className="sm:hidden mt-4">
        <Button
          variant="secondary"
          onClick={onQuickAction}
          iconName={getQuickActionIcon()}
          iconPosition="left"
          fullWidth
          className="shadow-subtle"
        >
          {getQuickActionText()}
        </Button>
      </div>
    </div>
  );
};

export default WelcomeCard;