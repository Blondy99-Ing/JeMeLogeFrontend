import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ConversationList from './components/ConversationList';
import ChatArea from './components/ChatArea';

const Messages = () => {
  const navigate = useNavigate();
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileView, setIsMobileView] = useState(false);
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);

  // Mock conversations data
  const [conversations, setConversations] = useState([
    {
      id: 1,
      contact: {
        name: "Pierre Dubois",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        isOnline: true,
        lastSeen: new Date(Date.now() - 300000) // 5 minutes ago
      },
      property: {
        id: 101,
        title: "Appartement 3 pièces - Centre ville",
        location: "Lyon 2ème, Rhône",
        type: "Appartement",
        price: 1200,
        bedrooms: 2,
        bathrooms: 1,
        area: 65,
        images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop"]
      },
      lastMessage: {
        id: 1,
        sender: "contact",
        content: "Bonjour, le bien est toujours disponible. Quand souhaiteriez-vous organiser la visite ?",
        timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
        status: "delivered"
      },
      messages: [
        {
          id: 1,
          sender: "me",
          content: "Bonjour, je suis intéressé par votre appartement. Serait-il possible d'organiser une visite cette semaine ?",
          timestamp: new Date(Date.now() - 3600000), // 1 hour ago
          status: "read"
        },
        {
          id: 2,
          sender: "contact",
          content: "Bonjour ! Merci pour votre intérêt. Bien sûr, nous pouvons organiser une visite. Êtes-vous disponible jeudi ou vendredi après-midi ?",
          timestamp: new Date(Date.now() - 3000000), // 50 minutes ago
          status: "delivered"
        },
        {
          id: 3,
          sender: "me",
          content: "Parfait ! Je serais disponible vendredi après-midi vers 15h. Cela vous convient-il ?",
          timestamp: new Date(Date.now() - 2400000), // 40 minutes ago
          status: "read"
        },
        {
          id: 4,
          sender: "contact",
          content: "Bonjour, le bien est toujours disponible. Quand souhaiteriez-vous organiser la visite ?",
          timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
          status: "delivered"
        }
      ],
      unreadCount: 1
    },
    {
      id: 2,
      contact: {
        name: "Marie Leroy",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        isOnline: false,
        lastSeen: new Date(Date.now() - 7200000) // 2 hours ago
      },
      property: {
        id: 102,
        title: "Studio meublé - Quartier étudiant",
        location: "Toulouse Centre, Haute-Garonne",
        type: "Studio",
        price: 650,
        bedrooms: 1,
        bathrooms: 1,
        area: 25,
        images: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"]
      },
      lastMessage: {
        id: 5,
        sender: "me",
        content: "Merci pour les informations. Je vais réfléchir et vous recontacter rapidement.",
        timestamp: new Date(Date.now() - 86400000), // 1 day ago
        status: "read"
      },
      messages: [
        {
          id: 5,
          sender: "contact",
          content: "Bonjour, voici les détails que vous avez demandés concernant le studio. Les charges incluent l'eau, l'électricité et internet.",
          timestamp: new Date(Date.now() - 90000000), // 25 hours ago
          status: "delivered"
        },
        {
          id: 6,
          sender: "me",
          content: "Merci pour les informations. Je vais réfléchir et vous recontacter rapidement.",
          timestamp: new Date(Date.now() - 86400000), // 1 day ago
          status: "read"
        }
      ],
      unreadCount: 0
    },
    {
      id: 3,
      contact: {
        name: "Jean Martin",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        isOnline: false,
        lastSeen: new Date(Date.now() - 172800000) // 2 days ago
      },
      property: {
        id: 103,
        title: "Maison avec jardin - Banlieue calme",
        location: "Villeurbanne, Rhône",
        type: "Maison",
        price: 1800,
        bedrooms: 4,
        bathrooms: 2,
        area: 120,
        images: ["https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop"]
      },
      lastMessage: {
        id: 7,
        sender: "contact",
        content: "Bonjour, j'ai bien reçu votre dossier. Je reviens vers vous dans les 48h pour vous donner une réponse.",
        timestamp: new Date(Date.now() - 259200000), // 3 days ago
        status: "delivered"
      },
      messages: [
        {
          id: 7,
          sender: "me",
          content: "Bonjour, suite à notre visite d'hier, je vous envoie mon dossier complet en pièce jointe.",
          timestamp: new Date(Date.now() - 345600000), // 4 days ago
          status: "read",
          attachment: {
            type: "document",
            name: "Dossier_locataire_complet.pdf",
            size: "2.4 MB",
            url: "#"
          }
        },
        {
          id: 8,
          sender: "contact",
          content: "Bonjour, j'ai bien reçu votre dossier. Je reviens vers vous dans les 48h pour vous donner une réponse.",
          timestamp: new Date(Date.now() - 259200000), // 3 days ago
          status: "delivered"
        }
      ],
      unreadCount: 0
    },
    {
      id: 4,
      contact: {
        name: "Sophie Bernard",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        isOnline: true,
        lastSeen: new Date()
      },
      property: {
        id: 104,
        title: "Loft moderne - Zone industrielle rénovée",
        location: "Marseille 3ème, Bouches-du-Rhône",
        type: "Loft",
        price: 1400,
        bedrooms: 2,
        bathrooms: 1,
        area: 85,
        images: ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop"]
      },
      lastMessage: {
        id: 9,
        sender: "me",
        content: "D'accord, à demain alors ! Bonne soirée.",
        timestamp: new Date(Date.now() - 43200000), // 12 hours ago
        status: "read"
      },
      messages: [
        {
          id: 9,
          sender: "contact",
          content: "Parfait ! Rendez-vous demain à 14h devant l\'immeuble. Je vous enverrai l\'adresse exacte par SMS.",
          timestamp: new Date(Date.now() - 43800000), // 12h10 ago
          status: "delivered"
        },
        {
          id: 10,
          sender: "me",
          content: "D'accord, à demain alors ! Bonne soirée.",
          timestamp: new Date(Date.now() - 43200000), // 12 hours ago
          status: "read"
        }
      ],
      unreadCount: 0
    }
  ]);

  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 1024;
      setIsMobileView(isMobile);
      if (!isMobile) {
        setShowChatOnMobile(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-select first conversation on desktop
  useEffect(() => {
    if (!isMobileView && conversations?.length > 0 && !activeConversationId) {
      setActiveConversationId(conversations?.[0]?.id);
    }
  }, [isMobileView, conversations, activeConversationId]);

  const handleConversationSelect = (conversationId) => {
    setActiveConversationId(conversationId);
    
    // Mark messages as read
    setConversations(prev => 
      prev?.map(conv => 
        conv?.id === conversationId 
          ? { ...conv, unreadCount: 0 }
          : conv
      )
    );

    if (isMobileView) {
      setShowChatOnMobile(true);
    }
  };

  const handleSendMessage = (content) => {
    if (!activeConversationId) return;

    const newMessage = {
      id: Date.now(),
      sender: "me",
      content,
      timestamp: new Date(),
      status: "sent"
    };

    setConversations(prev =>
      prev?.map(conv => {
        if (conv?.id === activeConversationId) {
          return {
            ...conv,
            messages: [...conv?.messages, newMessage],
            lastMessage: {
              ...newMessage,
              status: "delivered"
            }
          };
        }
        return conv;
      })
    );

    // Simulate message delivery status update
    setTimeout(() => {
      setConversations(prev =>
        prev?.map(conv => {
          if (conv?.id === activeConversationId) {
            return {
              ...conv,
              messages: conv?.messages?.map(msg =>
                msg?.id === newMessage?.id ? { ...msg, status: "delivered" } : msg
              )
            };
          }
          return conv;
        })
      );
    }, 1000);
  };

  const handleSendAttachment = (file) => {
    if (!activeConversationId) return;

    const newMessage = {
      id: Date.now(),
      sender: "me",
      content: `Fichier partagé: ${file?.name}`,
      timestamp: new Date(),
      status: "sent",
      attachment: {
        type: file?.type?.startsWith('image/') ? 'image' : 'document',
        name: file?.name,
        size: `${(file?.size / 1024 / 1024)?.toFixed(1)} MB`,
        url: URL.createObjectURL(file)
      }
    };

    setConversations(prev =>
      prev?.map(conv => {
        if (conv?.id === activeConversationId) {
          return {
            ...conv,
            messages: [...conv?.messages, newMessage],
            lastMessage: {
              ...newMessage,
              status: "delivered"
            }
          };
        }
        return conv;
      })
    );
  };

  const handleViewProperty = (propertyId) => {
    navigate(`/property-details?id=${propertyId}`);
  };

  const handleBackToList = () => {
    setShowChatOnMobile(false);
    setActiveConversationId(null);
  };

  const activeConversation = conversations?.find(conv => conv?.id === activeConversationId);

  const breadcrumbItems = [
    { label: 'Accueil', path: '/property-search', icon: 'Home' },
    { label: 'Messages', path: '/messages', icon: 'MessageCircle' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb - Hidden on mobile when chat is open */}
          <div className={`px-4 lg:px-6 pt-6 ${isMobileView && showChatOnMobile ? 'hidden' : ''}`}>
            <Breadcrumb items={breadcrumbItems} />
          </div>

          {/* Messages Interface */}
          <div className="h-[calc(100vh-8rem)] flex">
            {/* Conversation List - Hidden on mobile when chat is open */}
            <div className={`${isMobileView && showChatOnMobile ? 'hidden' : 'block'} ${isMobileView ? 'w-full' : ''}`}>
              <ConversationList
                conversations={conversations}
                activeConversationId={activeConversationId}
                onConversationSelect={handleConversationSelect}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            </div>

            {/* Chat Area - Hidden on mobile when no chat is selected */}
            <div className={`${isMobileView && !showChatOnMobile ? 'hidden' : 'flex-1'}`}>
              <ChatArea
                conversation={activeConversation}
                onSendMessage={handleSendMessage}
                onSendAttachment={handleSendAttachment}
                onViewProperty={handleViewProperty}
                onBackToList={handleBackToList}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Messages;