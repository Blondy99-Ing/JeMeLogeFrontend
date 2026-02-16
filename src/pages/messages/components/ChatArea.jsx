import React, { useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import PropertyContextCard from './PropertyContextCard';
import MessageBubble from './MessageBubble';
import MessageComposer from './MessageComposer';

const ChatArea = ({ 
  conversation, 
  onSendMessage, 
  onSendAttachment, 
  onViewProperty, 
  onBackToList,
  className = '' 
}) => {
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation?.messages]);

  if (!conversation) {
    return (
      <div className={`flex-1 flex flex-col items-center justify-center bg-background text-center p-8 ${className}`}>
        <Icon name="MessageCircle" size={64} className="text-muted-foreground mb-4" />
        <h2 className="font-heading font-bold text-xl text-foreground mb-2">
          Sélectionnez une conversation
        </h2>
        <p className="font-body text-muted-foreground max-w-md">
          Choisissez une conversation dans la liste pour commencer à échanger avec vos contacts.
        </p>
      </div>
    );
  }

  const formatLastSeen = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = (now - date) / (1000 * 60);
    
    if (diffInMinutes < 5) {
      return 'En ligne';
    } else if (diffInMinutes < 60) {
      return `Vu il y a ${Math.floor(diffInMinutes)} min`;
    } else if (diffInMinutes < 1440) { // Less than 24 hours
      return `Vu il y a ${Math.floor(diffInMinutes / 60)}h`;
    } else {
      return `Vu le ${date?.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })}`;
    }
  };

  return (
    <div className={`flex-1 flex flex-col bg-background ${className}`}>
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center space-x-3">
          {/* Back Button (Mobile) */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onBackToList}
            className="lg:hidden"
          >
            <Icon name="ArrowLeft" size={20} />
          </Button>

          {/* Contact Info */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                <img
                  src={conversation?.contact?.avatar}
                  alt={conversation?.contact?.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = '/assets/images/no_image.png';
                  }}
                />
              </div>
              {conversation?.contact?.isOnline && (
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-card"></div>
              )}
            </div>
            
            <div>
              <h2 className="font-body font-semibold text-foreground">
                {conversation?.contact?.name}
              </h2>
              <p className="font-caption text-xs text-muted-foreground">
                {conversation?.contact?.isOnline ? 'En ligne' : formatLastSeen(conversation?.contact?.lastSeen)}
              </p>
            </div>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-primary"
          >
            <Icon name="Phone" size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-primary"
          >
            <Icon name="Video" size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-primary"
          >
            <Icon name="MoreVertical" size={18} />
          </Button>
        </div>
      </div>
      {/* Messages Area */}
      <div className="flex-1 flex flex-col min-h-0">
        <div 
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto p-4 space-y-1"
        >
          {/* Property Context Card */}
          <PropertyContextCard
            property={conversation?.property}
            onViewProperty={onViewProperty}
          />

          {/* Messages */}
          <div className="space-y-1">
            {conversation?.messages?.map((message) => (
              <MessageBubble
                key={message?.id}
                message={message}
                isOwn={message?.sender === 'me'}
                contact={conversation?.contact}
              />
            ))}
          </div>

          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Composer */}
        <MessageComposer
          onSendMessage={onSendMessage}
          onSendAttachment={onSendAttachment}
        />
      </div>
    </div>
  );
};

export default ChatArea;