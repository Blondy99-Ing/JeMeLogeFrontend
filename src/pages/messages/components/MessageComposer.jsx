import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const MessageComposer = ({ onSendMessage, onSendAttachment, disabled = false }) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const fileInputRef = useRef(null);

  const messageTemplates = [
    {
      id: 1,
      title: "Demande de visite",
      content: "Bonjour, je suis intéressé(e) par votre bien. Serait-il possible d'organiser une visite ? Merci."
    },
    {
      id: 2,
      title: "Question sur les charges",
      content: "Bonjour, pourriez-vous me préciser quelles sont les charges incluses dans le loyer ? Merci."
    },
    {
      id: 3,
      title: "Disponibilité du bien",
      content: "Bonjour, ce bien est-il toujours disponible ? Si oui, à partir de quelle date ? Merci."
    },
    {
      id: 4,
      title: "Informations complémentaires",
      content: "Bonjour, pourriez-vous me donner plus d'informations sur le quartier et les transports à proximité ? Merci."
    }
  ];

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
      setIsTyping(false);
    }
  };

  const handleInputChange = (e) => {
    setMessage(e?.target?.value);
    setIsTyping(e?.target?.value?.length > 0);
  };

  const handleTemplateSelect = (template) => {
    setMessage(template?.content);
    setShowTemplates(false);
    setIsTyping(true);
  };

  const handleFileSelect = (e) => {
    const file = e?.target?.files?.[0];
    if (file && onSendAttachment) {
      onSendAttachment(file);
    }
    // Reset file input
    if (fileInputRef?.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerFileInput = () => {
    fileInputRef?.current?.click();
  };

  return (
    <div className="border-t border-border bg-card">
      {/* Templates Dropdown */}
      {showTemplates && (
        <div className="p-4 border-b border-border">
          <div className="grid gap-2">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-body font-semibold text-sm text-foreground">Messages types</h4>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowTemplates(false)}
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
            {messageTemplates?.map((template) => (
              <button
                key={template?.id}
                onClick={() => handleTemplateSelect(template)}
                className="text-left p-3 rounded-lg border border-border hover:bg-muted transition-colors duration-200"
              >
                <h5 className="font-body font-medium text-sm text-foreground mb-1">
                  {template?.title}
                </h5>
                <p className="font-body text-xs text-muted-foreground line-clamp-2">
                  {template?.content}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Composer */}
      <div className="p-4">
        <form onSubmit={handleSubmit} className="flex items-end space-x-3">
          {/* Action Buttons */}
          <div className="flex items-center space-x-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowTemplates(!showTemplates)}
              className="text-muted-foreground hover:text-primary"
              disabled={disabled}
            >
              <Icon name="MessageSquare" size={20} />
            </Button>
            
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={triggerFileInput}
              className="text-muted-foreground hover:text-primary"
              disabled={disabled}
            >
              <Icon name="Paperclip" size={20} />
            </Button>
          </div>

          {/* Message Input */}
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Tapez votre message..."
              value={message}
              onChange={handleInputChange}
              disabled={disabled}
              className="resize-none"
            />
          </div>

          {/* Send Button */}
          <Button
            type="submit"
            variant="default"
            size="icon"
            disabled={!message?.trim() || disabled}
            className="flex-shrink-0"
          >
            <Icon name="Send" size={18} />
          </Button>
        </form>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf,.doc,.docx"
          onChange={handleFileSelect}
          className="hidden"
        />

        {/* Typing Indicator */}
        {isTyping && (
          <div className="mt-2 text-xs text-muted-foreground font-caption">
            En cours de frappe...
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageComposer;