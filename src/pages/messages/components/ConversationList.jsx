import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Input from '../../../components/ui/Input';

const ConversationList = ({ conversations, activeConversationId, onConversationSelect, searchQuery, onSearchChange }) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const filteredConversations = conversations?.filter(conversation =>
    conversation?.contact?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    conversation?.property?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    conversation?.lastMessage?.content?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return date?.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 168) { // Less than a week
      return date?.toLocaleDateString('fr-FR', { weekday: 'short' });
    } else {
      return date?.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    }
  };

  const truncateMessage = (message, maxLength = 50) => {
    if (message?.length <= maxLength) return message;
    return message?.substring(0, maxLength) + '...';
  };

  return (
    <div className="w-full lg:w-80 bg-card border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="font-heading font-bold text-lg text-foreground mb-3">Messages</h2>
        
        {/* Search */}
        <div className="relative">
          <Input
            type="search"
            placeholder="Rechercher une conversation..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e?.target?.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            className="pl-10"
          />
          <Icon 
            name="Search" 
            size={16} 
            className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
              isSearchFocused ? 'text-primary' : 'text-muted-foreground'
            }`}
          />
        </div>
      </div>
      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {filteredConversations?.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center px-4">
            <Icon name="MessageCircle" size={48} className="text-muted-foreground mb-4" />
            <h3 className="font-heading font-semibold text-foreground mb-2">
              {searchQuery ? 'Aucun résultat' : 'Aucune conversation'}
            </h3>
            <p className="font-body text-sm text-muted-foreground">
              {searchQuery 
                ? 'Essayez avec d\'autres mots-clés' :'Vos conversations apparaîtront ici'
              }
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredConversations?.map((conversation) => (
              <button
                key={conversation?.id}
                onClick={() => onConversationSelect(conversation?.id)}
                className={`w-full p-4 text-left hover:bg-muted transition-colors duration-200 ${
                  activeConversationId === conversation?.id ? 'bg-muted border-r-2 border-primary' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                      <Image
                        src={conversation?.contact?.avatar}
                        alt={conversation?.contact?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {conversation?.contact?.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-card"></div>
                    )}
                    {conversation?.unreadCount > 0 && (
                      <div className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-heading font-semibold">
                        {conversation?.unreadCount > 9 ? '9+' : conversation?.unreadCount}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`font-body font-semibold text-sm truncate ${
                        conversation?.unreadCount > 0 ? 'text-foreground' : 'text-foreground'
                      }`}>
                        {conversation?.contact?.name}
                      </h3>
                      <span className="font-caption text-xs text-muted-foreground flex-shrink-0 ml-2">
                        {formatTimestamp(conversation?.lastMessage?.timestamp)}
                      </span>
                    </div>

                    {/* Property Reference */}
                    <div className="flex items-center space-x-1 mb-1">
                      <Icon name="Building" size={12} className="text-muted-foreground" />
                      <span className="font-caption text-xs text-muted-foreground truncate">
                        {conversation?.property?.title}
                      </span>
                    </div>

                    {/* Last Message */}
                    <p className={`font-body text-sm truncate ${
                      conversation?.unreadCount > 0 ? 'text-foreground font-medium' : 'text-muted-foreground'
                    }`}>
                      {conversation?.lastMessage?.sender === 'me' && (
                        <span className="text-primary mr-1">Vous:</span>
                      )}
                      {truncateMessage(conversation?.lastMessage?.content)}
                    </p>

                    {/* Message Status */}
                    {conversation?.lastMessage?.sender === 'me' && (
                      <div className="flex items-center justify-end mt-1">
                        <Icon 
                          name={conversation?.lastMessage?.status === 'read' ? 'CheckCheck' : 'Check'} 
                          size={12} 
                          className={`${
                            conversation?.lastMessage?.status === 'read' ? 'text-primary' : 'text-muted-foreground'
                          }`}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationList;