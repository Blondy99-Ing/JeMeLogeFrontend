import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MessagesCard = ({ conversations, onViewAll }) => {
  const navigate = useNavigate();

  const handleConversationClick = (conversationId) => {
    navigate(`/messages?conversation=${conversationId}`);
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'À l\'instant';
    if (diffInMinutes < 60) return `${diffInMinutes} min`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}j`;
  };

  const getInitials = (name) => {
    return name?.split(' ')?.map(n => n?.[0])?.join('')?.toUpperCase();
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="MessageCircle" size={20} className="text-accent" />
            <span>Messages récents</span>
          </h3>
          <Button variant="ghost" size="sm" onClick={onViewAll}>
            Voir tout
            <Icon name="ArrowRight" size={16} className="ml-1" />
          </Button>
        </div>
      </div>
      <div className="p-6">
        {conversations?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="MessageCircle" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="font-body text-muted-foreground mb-2">
              Aucun message
            </p>
            <p className="font-caption text-xs text-muted-foreground">
              Vos conversations apparaîtront ici
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {conversations?.slice(0, 3)?.map((conversation) => (
              <div
                key={conversation?.id}
                onClick={() => handleConversationClick(conversation?.id)}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors duration-200"
              >
                <div className="relative">
                  <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                    <span className="font-heading font-semibold text-sm text-secondary-foreground">
                      {getInitials(conversation?.contact)}
                    </span>
                  </div>
                  {conversation?.unread > 0 && (
                    <div className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse-gentle">
                      {conversation?.unread}
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-body font-semibold text-sm text-foreground truncate">
                      {conversation?.contact}
                    </h4>
                    <span className="font-caption text-xs text-muted-foreground">
                      {formatTimeAgo(conversation?.lastMessage?.timestamp)}
                    </span>
                  </div>
                  <p className="font-body text-sm text-muted-foreground truncate">
                    {conversation?.lastMessage?.content}
                  </p>
                  {conversation?.property && (
                    <p className="font-caption text-xs text-accent mt-1 truncate">
                      À propos de: {conversation?.property}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagesCard;