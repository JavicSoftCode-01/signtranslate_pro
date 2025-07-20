import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationDetail = ({ 
  conversation, 
  onClose, 
  onReplay, 
  onExport, 
  onShare,
  className = '' 
}) => {
  const [selectedMessages, setSelectedMessages] = useState([]);
  const [showExportOptions, setShowExportOptions] = useState(false);

  if (!conversation) return null;

  const formatTime = (timestamp) => {
    return new Intl.DateTimeFormat('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(new Date(timestamp));
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  const getConfidenceColor = (score) => {
    if (score >= 0.8) return 'text-success bg-success/10 border-success/20';
    if (score >= 0.6) return 'text-warning bg-warning/10 border-warning/20';
    return 'text-error bg-error/10 border-error/20';
  };

  const getModeIcon = (mode) => {
    switch (mode) {
      case 'visual-to-text': return 'Eye';
      case 'audio-to-text': return 'Mic';
      case 'bidirectional': return 'ArrowLeftRight';
      default: return 'MessageSquare';
    }
  };

  const getModeLabel = (mode) => {
    switch (mode) {
      case 'visual-to-text': return 'Visual a Texto';
      case 'audio-to-text': return 'Audio a Texto';
      case 'bidirectional': return 'Bidireccional';
      default: return 'Conversación';
    }
  };

  const handleMessageSelect = (messageId) => {
    setSelectedMessages(prev => 
      prev.includes(messageId) 
        ? prev.filter(id => id !== messageId)
        : [...prev, messageId]
    );
  };

  const handleSelectAll = () => {
    if (selectedMessages.length === conversation.messages.length) {
      setSelectedMessages([]);
    } else {
      setSelectedMessages(conversation.messages.map(msg => msg.id));
    }
  };

  const handleExport = (format) => {
    onExport(conversation.id, format, selectedMessages);
    setShowExportOptions(false);
  };

  return (
    <div className={`bg-surface border border-border rounded-xl overflow-hidden ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Icon 
                name={getModeIcon(conversation.mode)} 
                size={20} 
                className="text-primary" 
              />
              <h2 className="text-lg font-semibold text-foreground">
                {getModeLabel(conversation.mode)}
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              {formatDate(conversation.date)}
            </p>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="lg:hidden"
            aria-label="Cerrar detalle"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">
              {Math.floor(conversation.duration / 60)}:{(conversation.duration % 60).toString().padStart(2, '0')}
            </div>
            <div className="text-xs text-muted-foreground">Duración</div>
          </div>
          
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">
              {conversation.messages.length}
            </div>
            <div className="text-xs text-muted-foreground">Mensajes</div>
          </div>
          
          <div className="text-center">
            <div className={`text-lg font-semibold ${getConfidenceColor(conversation.averageConfidence).split(' ')[0]}`}>
              {Math.round(conversation.averageConfidence * 100)}%
            </div>
            <div className="text-xs text-muted-foreground">Confianza</div>
          </div>
          
          <div className="text-center">
            <div className="text-lg">
              {conversation.emotionSummary?.dominant || '😐'}
            </div>
            <div className="text-xs text-muted-foreground">Emoción</div>
          </div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="p-4 border-b border-border bg-surface">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSelectAll}
              iconName={selectedMessages.length === conversation.messages.length ? "CheckSquare" : "Square"}
              iconPosition="left"
            >
              {selectedMessages.length === conversation.messages.length ? 'Deseleccionar' : 'Seleccionar'} todo
            </Button>
            
            {selectedMessages.length > 0 && (
              <span className="text-sm text-muted-foreground">
                {selectedMessages.length} seleccionados
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onReplay(conversation.id)}
              iconName="Play"
              iconPosition="left"
            >
              Reproducir
            </Button>
            
            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowExportOptions(!showExportOptions)}
                iconName="Download"
                iconPosition="left"
              >
                Exportar
              </Button>
              
              {showExportOptions && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-surface border border-border rounded-lg shadow-soft-lg z-50">
                  <div className="p-2 space-y-1">
                    <button
                      onClick={() => handleExport('txt')}
                      className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md"
                    >
                      <Icon name="FileText" size={16} className="mr-2" />
                      Texto (.txt)
                    </button>
                    <button
                      onClick={() => handleExport('pdf')}
                      className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md"
                    >
                      <Icon name="FileType" size={16} className="mr-2" />
                      PDF (.pdf)
                    </button>
                    <button
                      onClick={() => handleExport('json')}
                      className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md"
                    >
                      <Icon name="Code" size={16} className="mr-2" />
                      JSON (.json)
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => onShare(conversation.id)}
              iconName="Share"
              iconPosition="left"
            >
              Compartir
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto max-h-96">
        <div className="p-4 space-y-4">
          {conversation.messages.map((message, index) => (
            <div 
              key={message.id}
              className={`
                flex items-start space-x-3 p-3 rounded-lg border transition-all duration-200
                ${selectedMessages.includes(message.id) 
                  ? 'bg-primary/5 border-primary/20' :'bg-surface border-border hover:bg-muted/30'
                }
              `}
            >
              {/* Selection Checkbox */}
              <button
                onClick={() => handleMessageSelect(message.id)}
                className="mt-1 w-4 h-4 border border-border rounded flex items-center justify-center hover:border-primary"
                aria-label={`Seleccionar mensaje ${index + 1}`}
              >
                {selectedMessages.includes(message.id) && (
                  <Icon name="Check" size={12} className="text-primary" />
                )}
              </button>

              {/* Message Icon */}
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Icon 
                  name={message.type === 'sign' ? 'Hand' : message.type === 'audio' ? 'Mic' : 'MessageSquare'} 
                  size={14} 
                  className="text-primary" 
                />
              </div>

              {/* Message Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm font-medium text-foreground">
                    {message.type === 'sign' ? 'Señas' : message.type === 'audio' ? 'Audio' : 'Texto'}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {formatTime(message.timestamp)}
                  </span>
                  {message.confidence && (
                    <span className={`
                      text-xs px-2 py-0.5 rounded-full border font-medium
                      ${getConfidenceColor(message.confidence)}
                    `}>
                      {Math.round(message.confidence * 100)}%
                    </span>
                  )}
                  {message.emotion && (
                    <span className="text-sm" title={`Emoción detectada: ${message.emotion.label}`}>
                      {message.emotion.emoji}
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-foreground leading-relaxed">
                  {message.content}
                </p>
                
                {message.originalText && message.originalText !== message.content && (
                  <div className="mt-2 p-2 bg-muted/50 rounded border-l-2 border-primary/30">
                    <p className="text-xs text-muted-foreground mb-1">Texto original:</p>
                    <p className="text-xs text-foreground italic">{message.originalText}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConversationDetail;