import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import ConversationCard from './components/ConversationCard';
import SearchFilterBar from './components/SearchFilterBar';
import ConversationDetail from './components/ConversationDetail';
import BulkActionsBar from './components/BulkActionsBar';
import EmptyState from './components/EmptyState';

const TranslationHistoryConversations = () => {
  const navigate = useNavigate();
  
  // State management
  const [conversations, setConversations] = useState([]);
  const [filteredConversations, setFilteredConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [selectedConversations, setSelectedConversations] = useState([]);
  const [expandedCards, setExpandedCards] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    mode: 'all',
    confidence: 'all',
    duration: 'all',
    dateFrom: '',
    dateTo: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // Mock data
  const mockConversations = [
    {
      id: 'conv-001',
      date: new Date('2025-01-20T14:30:00'),
      duration: 180,
      mode: 'visual-to-text',
      averageConfidence: 0.87,
      messageCount: 12,
      preview: "Hola, ¿cómo estás? Me alegra verte hoy. ¿Necesitas ayuda con algo específico?",
      emotionSummary: {
        dominant: '😊',
        confidence: 0.92,
        label: 'Alegría'
      },
      messages: [
        {
          id: 'msg-001',
          type: 'sign',
          content: "Hola, ¿cómo estás?",
          timestamp: new Date('2025-01-20T14:30:15'),
          confidence: 0.89,
          emotion: { emoji: '😊', label: 'Alegría' }
        },
        {
          id: 'msg-002',
          type: 'text',
          content: "¡Hola! Estoy muy bien, gracias por preguntar.",
          timestamp: new Date('2025-01-20T14:30:45'),
          confidence: 0.95
        },
        {
          id: 'msg-003',
          type: 'sign',
          content: "Me alegra verte hoy. ¿Necesitas ayuda con algo específico?",
          timestamp: new Date('2025-01-20T14:31:20'),
          confidence: 0.82,
          emotion: { emoji: '🤝', label: 'Amabilidad' }
        }
      ]
    },
    {
      id: 'conv-002',
      date: new Date('2025-01-19T16:45:00'),
      duration: 420,
      mode: 'bidirectional',
      averageConfidence: 0.73,
      messageCount: 24,
      preview: "Necesito información sobre el horario de la biblioteca. ¿Está abierta los fines de semana?",
      emotionSummary: {
        dominant: '🤔',
        confidence: 0.78,
        label: 'Curiosidad'
      },
      messages: [
        {
          id: 'msg-004',
          type: 'sign',
          content: "Necesito información sobre el horario de la biblioteca.",
          timestamp: new Date('2025-01-19T16:45:10'),
          confidence: 0.76,
          emotion: { emoji: '🤔', label: 'Curiosidad' }
        },
        {
          id: 'msg-005',
          type: 'audio',
          content: "La biblioteca está abierta de lunes a viernes de 9:00 a 18:00.",
          timestamp: new Date('2025-01-19T16:45:35'),
          confidence: 0.91
        },
        {
          id: 'msg-006',
          type: 'sign',
          content: "¿Está abierta los fines de semana?",
          timestamp: new Date('2025-01-19T16:46:00'),
          confidence: 0.68,
          emotion: { emoji: '❓', label: 'Pregunta' }
        }
      ]
    },
    {
      id: 'conv-003',
      date: new Date('2025-01-18T10:15:00'),
      duration: 95,
      mode: 'audio-to-text',
      averageConfidence: 0.94,
      messageCount: 6,
      preview: "Gracias por la presentación. Fue muy informativa y clara.",
      emotionSummary: {
        dominant: '👏',
        confidence: 0.88,
        label: 'Aprecio'
      },
      messages: [
        {
          id: 'msg-007',
          type: 'audio',
          content: "Gracias por la presentación. Fue muy informativa y clara.",
          timestamp: new Date('2025-01-18T10:15:20'),
          confidence: 0.96
        },
        {
          id: 'msg-008',
          type: 'sign',
          content: "Me alegra que te haya gustado. ¿Tienes alguna pregunta?",
          timestamp: new Date('2025-01-18T10:15:50'),
          confidence: 0.92,
          emotion: { emoji: '😊', label: 'Satisfacción' }
        }
      ]
    },
    {
      id: 'conv-004',
      date: new Date('2025-01-17T13:20:00'),
      duration: 310,
      mode: 'visual-to-text',
      averageConfidence: 0.65,
      messageCount: 18,
      preview: "Disculpa, no entendí bien la última parte. ¿Podrías repetir?",
      emotionSummary: {
        dominant: '😕',
        confidence: 0.71,
        label: 'Confusión'
      },
      messages: [
        {
          id: 'msg-009',
          type: 'sign',
          content: "Disculpa, no entendí bien la última parte.",
          timestamp: new Date('2025-01-17T13:20:15'),
          confidence: 0.58,
          emotion: { emoji: '😕', label: 'Confusión' }
        },
        {
          id: 'msg-010',
          type: 'text',
          content: "Por supuesto, te lo explico de nuevo más despacio.",
          timestamp: new Date('2025-01-17T13:20:40'),
          confidence: 0.89
        },
        {
          id: 'msg-011',
          type: 'sign',
          content: "¿Podrías repetir?",
          timestamp: new Date('2025-01-17T13:21:10'),
          confidence: 0.72,
          emotion: { emoji: '🙏', label: 'Solicitud' }
        }
      ]
    },
    {
      id: 'conv-005',
      date: new Date('2025-01-16T09:30:00'),
      duration: 150,
      mode: 'bidirectional',
      averageConfidence: 0.81,
      messageCount: 10,
      preview: "Buenos días. Vengo a recoger mi pedido. El número de referencia es 12345.",
      emotionSummary: {
        dominant: '😐',
        confidence: 0.65,
        label: 'Neutral'
      },
      messages: [
        {
          id: 'msg-012',
          type: 'sign',
          content: "Buenos días. Vengo a recoger mi pedido.",
          timestamp: new Date('2025-01-16T09:30:10'),
          confidence: 0.85,
          emotion: { emoji: '😐', label: 'Neutral' }
        },
        {
          id: 'msg-013',
          type: 'audio',
          content: "Buenos días. ¿Cuál es su número de referencia?",
          timestamp: new Date('2025-01-16T09:30:25'),
          confidence: 0.93
        },
        {
          id: 'msg-014',
          type: 'sign',
          content: "El número de referencia es 12345.",
          timestamp: new Date('2025-01-16T09:30:45'),
          confidence: 0.79,
          originalText: "El número es doce mil trescientos cuarenta y cinco"
        }
      ]
    }
  ];

  // Load conversations
  useEffect(() => {
    const loadConversations = async () => {
      setIsLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setConversations(mockConversations);
        setError(null);
      } catch (err) {
        setError('Error al cargar las conversaciones');
      } finally {
        setIsLoading(false);
      }
    };

    loadConversations();
  }, []);

  // Filter conversations
  useEffect(() => {
    let filtered = [...conversations];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(conv => 
        conv.preview.toLowerCase().includes(query) ||
        conv.messages.some(msg => msg.content.toLowerCase().includes(query))
      );
    }

    // Mode filter
    if (filters.mode && filters.mode !== 'all') {
      filtered = filtered.filter(conv => conv.mode === filters.mode);
    }

    // Confidence filter
    if (filters.confidence && filters.confidence !== 'all') {
      filtered = filtered.filter(conv => {
        switch (filters.confidence) {
          case 'high': return conv.averageConfidence >= 0.8;
          case 'medium': return conv.averageConfidence >= 0.6 && conv.averageConfidence < 0.8;
          case 'low': return conv.averageConfidence < 0.6;
          default: return true;
        }
      });
    }

    // Duration filter
    if (filters.duration && filters.duration !== 'all') {
      filtered = filtered.filter(conv => {
        switch (filters.duration) {
          case 'short': return conv.duration < 120;
          case 'medium': return conv.duration >= 120 && conv.duration <= 600;
          case 'long': return conv.duration > 600;
          default: return true;
        }
      });
    }

    // Date range filter
    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      filtered = filtered.filter(conv => new Date(conv.date) >= fromDate);
    }
    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      toDate.setHours(23, 59, 59, 999);
      filtered = filtered.filter(conv => new Date(conv.date) <= toDate);
    }

    setFilteredConversations(filtered);
  }, [conversations, searchQuery, filters]);

  // Handlers
  const handleCardExpand = (conversationId) => {
    if (window.innerWidth >= 1024) {
      // Desktop: show in detail panel
      const conversation = conversations.find(c => c.id === conversationId);
      setSelectedConversation(conversation);
    } else {
      // Mobile: expand card
      setExpandedCards(prev => 
        prev.includes(conversationId)
          ? prev.filter(id => id !== conversationId)
          : [...prev, conversationId]
      );
    }
  };

  const handleConversationSelect = (conversationId) => {
    setSelectedConversations(prev => 
      prev.includes(conversationId)
        ? prev.filter(id => id !== conversationId)
        : [...prev, conversationId]
    );
  };

  const handleBulkDelete = useCallback(async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setConversations(prev => 
        prev.filter(conv => !selectedConversations.includes(conv.id))
      );
      setSelectedConversations([]);
    } catch (err) {
      console.error('Error deleting conversations:', err);
    }
  }, [selectedConversations]);

  const handleBulkExport = useCallback((format) => {
    const selectedData = conversations.filter(conv => 
      selectedConversations.includes(conv.id)
    );
    
    // Simulate export functionality
    console.log(`Exporting ${selectedData.length} conversations as ${format}`);
    
    // In a real app, this would trigger file download
    alert(`Exportando ${selectedData.length} conversaciones como ${format.toUpperCase()}`);
  }, [conversations, selectedConversations]);

  const handleBulkShare = useCallback(() => {
    // Simulate share functionality
    console.log(`Sharing ${selectedConversations.length} conversations`);
    alert(`Compartiendo ${selectedConversations.length} conversaciones`);
  }, [selectedConversations]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      // Simulate refresh
      await new Promise(resolve => setTimeout(resolve, 1000));
      // In a real app, this would fetch latest data
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setFilters({
      mode: 'all',
      confidence: 'all',
      duration: 'all',
      dateFrom: '',
      dateTo: ''
    });
  };

  const handleStartTranslation = () => {
    navigate('/real-time-translation-interface');
  };

  const getEmptyStateType = () => {
    if (error) return 'loading-error';
    if (conversations.length === 0) return 'no-conversations';
    if (searchQuery.trim() && filteredConversations.length === 0) return 'no-search-results';
    if (filteredConversations.length === 0) return 'no-filtered-results';
    return 'no-conversations';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Layout */}
      <div className="hidden lg:flex lg:ml-60">
        <div className="flex-1 flex">
          {/* Conversations List */}
          <div className="w-1/2 border-r border-border flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-border bg-surface">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-semibold text-foreground">
                    Historial de Conversaciones
                  </h1>
                  <p className="text-muted-foreground">
                    Revisa y gestiona tus traducciones pasadas
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={handleRefresh}
                  loading={isRefreshing}
                  iconName="RefreshCw"
                  iconPosition="left"
                >
                  Actualizar
                </Button>
              </div>
            </div>

            {/* Search and Filters */}
            <SearchFilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filters={filters}
              onFiltersChange={setFilters}
              onClearFilters={handleClearFilters}
            />

            {/* Conversations List */}
            <div className="flex-1 overflow-y-auto">
              {isLoading ? (
                <div className="flex items-center justify-center py-16">
                  <div className="flex items-center space-x-3">
                    <Icon name="Loader2" size={20} className="animate-spin text-primary" />
                    <span className="text-muted-foreground">Cargando conversaciones...</span>
                  </div>
                </div>
              ) : filteredConversations.length === 0 ? (
                <EmptyState
                  type={getEmptyStateType()}
                  searchQuery={searchQuery}
                  onClearSearch={handleClearFilters}
                  onStartTranslation={handleStartTranslation}
                />
              ) : (
                <div className="p-4 space-y-4">
                  {filteredConversations.map((conversation) => (
                    <ConversationCard
                      key={conversation.id}
                      conversation={conversation}
                      onExpand={handleCardExpand}
                      onDelete={(id) => handleBulkDelete([id])}
                      onShare={(id) => handleBulkShare([id])}
                      onReplay={(id) => console.log('Replay:', id)}
                      isExpanded={false}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Detail Panel */}
          <div className="w-1/2 flex flex-col">
            {selectedConversation ? (
              <ConversationDetail
                conversation={selectedConversation}
                onClose={() => setSelectedConversation(null)}
                onReplay={(id) => console.log('Replay:', id)}
                onExport={(id, format, messages) => console.log('Export:', { id, format, messages })}
                onShare={(id) => console.log('Share:', id)}
                className="h-full"
              />
            ) : (
              <div className="flex-1 flex items-center justify-center bg-muted/20">
                <div className="text-center">
                  <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    Selecciona una conversación
                  </h3>
                  <p className="text-muted-foreground">
                    Elige una conversación de la lista para ver los detalles
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-surface border-b border-border">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-xl font-semibold text-foreground">
                  Historial
                </h1>
                <p className="text-sm text-muted-foreground">
                  {filteredConversations.length} conversación{filteredConversations.length !== 1 ? 'es' : ''}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                loading={isRefreshing}
                iconName="RefreshCw"
              />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filters={filters}
          onFiltersChange={setFilters}
          onClearFilters={handleClearFilters}
          className="sticky top-16 z-30"
        />

        {/* Content */}
        <div className="pb-20">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="flex items-center space-x-3">
                <Icon name="Loader2" size={20} className="animate-spin text-primary" />
                <span className="text-muted-foreground">Cargando...</span>
              </div>
            </div>
          ) : filteredConversations.length === 0 ? (
            <EmptyState
              type={getEmptyStateType()}
              searchQuery={searchQuery}
              onClearSearch={handleClearFilters}
              onStartTranslation={handleStartTranslation}
            />
          ) : (
            <div className="p-4 space-y-4">
              {filteredConversations.map((conversation) => (
                <ConversationCard
                  key={conversation.id}
                  conversation={conversation}
                  onExpand={handleCardExpand}
                  onDelete={(id) => handleBulkDelete([id])}
                  onShare={(id) => handleBulkShare([id])}
                  onReplay={(id) => console.log('Replay:', id)}
                  isExpanded={expandedCards.includes(conversation.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bulk Actions Bar */}
      <BulkActionsBar
        selectedCount={selectedConversations.length}
        onDelete={handleBulkDelete}
        onExport={handleBulkExport}
        onShare={handleBulkShare}
        onClearSelection={() => setSelectedConversations([])}
      />

      {/* Bottom Navigation */}
      <BottomTabNavigation />
    </div>
  );
};

export default TranslationHistoryConversations;