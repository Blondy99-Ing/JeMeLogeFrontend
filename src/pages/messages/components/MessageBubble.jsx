import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MessageBubble = ({ message, isOwn, contact }) => {
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  const renderAttachment = (attachment) => {
    switch (attachment?.type) {
      case 'image':
        return (
          <div className="mt-2 rounded-lg overflow-hidden max-w-xs">
            <Image
              src={attachment?.url}
              alt="Image partagée"
              className="w-full h-auto"
            />
          </div>
        );
      case 'document':
        return (
          <div className="mt-2 flex items-center space-x-2 p-3 bg-muted rounded-lg max-w-xs">
            <Icon name="FileText" size={20} className="text-muted-foreground" />
            <div className="flex-1 min-w-0">
              <p className="font-body text-sm font-medium text-foreground truncate">
                {attachment?.name}
              </p>
              <p className="font-caption text-xs text-muted-foreground">
                {attachment?.size}
              </p>
            </div>
            <Icon name="Download" size={16} className="text-primary cursor-pointer" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`flex items-end space-x-2 mb-4 ${isOwn ? 'flex-row-reverse space-x-reverse' : ''}`}>
      {/* Avatar */}
      {!isOwn && (
        <div className="w-8 h-8 rounded-full overflow-hidden bg-muted flex-shrink-0">
          <Image
            src={contact?.avatar}
            alt={contact?.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      {/* Message Content */}
      <div className={`flex flex-col max-w-xs lg:max-w-md ${isOwn ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-4 py-2 rounded-2xl ${
            isOwn
              ? 'bg-primary text-primary-foreground rounded-br-md'
              : 'bg-muted text-foreground rounded-bl-md'
          }`}
        >
          <p className="font-body text-sm whitespace-pre-wrap break-words">
            {message?.content}
          </p>
          
          {message?.attachment && renderAttachment(message?.attachment)}
        </div>

        {/* Timestamp and Status */}
        <div className={`flex items-center space-x-1 mt-1 ${isOwn ? 'flex-row-reverse space-x-reverse' : ''}`}>
          <span className="font-caption text-xs text-muted-foreground">
            {formatTimestamp(message?.timestamp)}
          </span>
          
          {isOwn && (
            <Icon 
              name={message?.status === 'read' ? 'CheckCheck' : message?.status === 'delivered' ? 'Check' : 'Clock'} 
              size={12} 
              className={`${
                message?.status === 'read' ? 'text-primary' : 'text-muted-foreground'
              }`}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;