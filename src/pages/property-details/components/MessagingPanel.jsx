import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const MessagingPanel = ({ isOpen, onClose, landlord, property }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Mock conversation history
  const mockMessages = [
    {
      id: 1,
      sender: 'landlord',
      content: `Bonjour ! Merci pour votre intérêt pour mon appartement "${property?.title}". Je suis disponible pour répondre à toutes vos questions.`,
      timestamp: new Date(Date.now() - 86400000), // 1 day ago
      read: true
    },
    {
      id: 2,
      sender: 'user',
      content: 'Bonjour, je suis très intéressé(e) par votre bien. Serait-il possible d\'organiser une visite cette semaine ?',
      timestamp: new Date(Date.now() - 82800000), // 23 hours ago
      read: true
    },
    {
      id: 3,
      sender: 'landlord',
      content: 'Bien sûr ! Je peux vous proposer une visite mercredi à 14h ou vendredi à 16h. Quel créneau vous conviendrait le mieux ?',
      timestamp: new Date(Date.now() - 79200000), // 22 hours ago
      read: true
    }
  ];

  useEffect(() => {
    if (isOpen) {
      setMessages(mockMessages);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e?.preventDefault();
    if (!message?.trim() || isLoading) return;

    const newMessage = {
      id: messages?.length + 1,
      sender: 'user',
      content: message?.trim(),
      timestamp: new Date(),
      read: false
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage('');
    setIsLoading(true);

    // Simulate landlord response
    setTimeout(() => {
      const responses = [
        "Merci pour votre message ! Je vous réponds dans les plus brefs délais.",
        "C\'est noté ! Je reviens vers vous rapidement avec une réponse.",
        "Parfait ! Je vais vérifier ma disponibilité et vous confirme cela.",
        "Excellente question ! Laissez-moi vous donner tous les détails."
      ];
      
      const randomResponse = responses?.[Math.floor(Math.random() * responses?.length)];
      
      const landlordResponse = {
        id: messages?.length + 2,
        sender: 'landlord',
        content: randomResponse,
        timestamp: new Date(),
        read: false
      };

      setMessages(prev => [...prev, landlordResponse]);
      setIsLoading(false);
    }, 2000);
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `Il y a ${days} jour${days > 1 ? 's' : ''}`;
    } else if (hours > 0) {
      return `Il y a ${hours}h`;
    } else {
      return 'À l\'instant';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-elevated w-full max-w-2xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
              <img
                src={landlord?.avatar}
                alt={landlord?.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = '/assets/images/no_image.png';
                }}
              />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-foreground">
                {landlord?.name}
              </h3>
              <p className="font-body text-sm text-muted-foreground">
                {property?.title}
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages?.map((msg) => (
            <div
              key={msg?.id}
              className={`flex ${msg?.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  msg?.sender === 'user' ?'bg-primary text-primary-foreground' :'bg-muted text-foreground'
                }`}
              >
                <p className="font-body text-sm whitespace-pre-wrap">
                  {msg?.content}
                </p>
                <p
                  className={`font-body text-xs mt-1 ${
                    msg?.sender === 'user' ?'text-primary-foreground/70' :'text-muted-foreground'
                  }`}
                >
                  {formatTimestamp(msg?.timestamp)}
                </p>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted text-foreground px-4 py-2 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="font-body text-xs text-muted-foreground">
                    {landlord?.name} écrit...
                  </span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-border">
          <form onSubmit={handleSendMessage} className="flex space-x-2">
            <div className="flex-1">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e?.target?.value)}
                placeholder="Tapez votre message..."
                className="w-full px-3 py-2 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent font-body text-sm"
                rows="2"
                disabled={isLoading}
                onKeyDown={(e) => {
                  if (e?.key === 'Enter' && !e?.shiftKey) {
                    e?.preventDefault();
                    handleSendMessage(e);
                  }
                }}
              />
            </div>
            <Button
              type="submit"
              variant="default"
              size="icon"
              disabled={!message?.trim() || isLoading}
              className="self-end"
            >
              <Icon name="Send" size={18} />
            </Button>
          </form>
          
          <p className="font-body text-xs text-muted-foreground mt-2">
            Appuyez sur Entrée pour envoyer, Maj+Entrée pour une nouvelle ligne
          </p>
        </div>
      </div>
    </div>
  );
};

export default MessagingPanel;