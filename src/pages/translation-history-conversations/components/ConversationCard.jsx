import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationCard = ({ 
  conversation, 
  onExpand, 
  onDelete, 
  onShare, 
  onReplay,
  isExpanded = false,
  className = '' 
}) => {
  const [showActions, setShowActions] = useState(false);

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  const getConfidenceColor = (score) => {
    if (score >= 0.8) return 'text-success bg-success/10';
    if (score >= 0.6) return 'text-warning bg-warning/10';
    return 'text-error bg-error/10';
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

  const handleSwipeAction = (action, e) => {
    e.stopPropagation();
    if (action === 'delete') {
      onDelete(conversation.id);
    } else if (action === 'share') {
      onShare(conversation.id);
    }
    setShowActions(false);
  };

  return (
    <div 
      className={`
        bg-surface border border-border rounded-xl overflow-hidden
        transition-all duration-200 hover:shadow-soft-md ${className}
      `}
    >
      {/* Main Card Content */}
      <div 
        className="p-4 cursor-pointer"
        onClick={() => onExpand(conversation.id)}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <Icon 
                name={getModeIcon(conversation.mode)} 
                size={16} 
                className="text-primary" 
              />
              <span className="text-sm font-medium text-foreground">
                {getModeLabel(conversation.mode)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {formatDate(conversation.date)}
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Duration */}
            <div className="flex items-center space-x-1 px-2 py-1 bg-muted rounded-md">
              <Icon name="Clock" size={12} className="text-muted-foreground" />
              <span className="text-xs font-mono text-muted-foreground">
                {formatDuration(conversation.duration)}
              </span>
            </div>
            
            {/* Confidence Score */}
            <div className={`
              flex items-center space-x-1 px-2 py-1 rounded-md
              ${getConfidenceColor(conversation.averageConfidence)}
            `}>
              <Icon name="Target" size={12} />
              <span className="text-xs font-semibold">
                {Math.round(conversation.averageConfidence * 100)}%
              </span>
            </div>
          </div>
        </div>

        {/* Preview Content */}
        <div className="mb-3">
          <p className="text-sm text-foreground line-clamp-2">
            {conversation.preview}
          </p>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Icon name="MessageSquare" size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {conversation.messageCount} mensajes
              </span>
            </div>
            
            {conversation.emotionSummary && (
              <div className="flex items-center space-x-1">
                <span className="text-sm">{conversation.emotionSummary.dominant}</span>
                <span className="text-xs text-muted-foreground">
                  {Math.round(conversation.emotionSummary.confidence * 100)}%
                </span>
              </div>
            )}
          </div>

          {/* Expand Indicator */}
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="text-muted-foreground" 
          />
        </div>
      </div>

      {/* Mobile Swipe Actions */}
      <div className="lg:hidden">
        {showActions && (
          <div className="flex bg-muted border-t border-border">
            <button
              onClick={(e) => handleSwipeAction('share', e)}
              className="flex-1 flex items-center justify-center py-3 text-primary hover:bg-primary/10"
            >
              <Icon name="Share" size={16} className="mr-2" />
              <span className="text-sm font-medium">Compartir</span>
            </button>
            <button
              onClick={(e) => handleSwipeAction('delete', e)}
              className="flex-1 flex items-center justify-center py-3 text-error hover:bg-error/10 border-l border-border"
            >
              <Icon name="Trash2" size={16} className="mr-2" />
              <span className="text-sm font-medium">Eliminar</span>
            </button>
          </div>
        )}
      </div>

      {/* Desktop Actions */}
      <div className="hidden lg:block">
        {isExpanded && (
          <div className="px-4 pb-4 border-t border-border bg-muted/30">
            <div className="flex items-center justify-end space-x-2 pt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onReplay(conversation.id);
                }}
                iconName="Play"
                iconPosition="left"
              >
                Reproducir
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onShare(conversation.id);
                }}
                iconName="Share"
                iconPosition="left"
              >
                Compartir
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(conversation.id);
                }}
                iconName="Trash2"
                iconPosition="left"
              >
                Eliminar
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-4 pb-4 border-t border-border">
          <div className="space-y-3 pt-4">
            {conversation?.messages?.slice(0, 3).map((message, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon 
                    name={message?.type === 'sign' ? 'Hand' : 'MessageSquare'} 
                    size={14} 
                    className="text-primary" 
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-medium text-foreground">
                      {message?.type === 'sign' ? 'Señas' : 'Texto'}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {message?.timestamp ? formatDate(message.timestamp) : ''}
                    </span>
                    {message?.confidence && (
                      <span className={`
                        text-xs px-1.5 py-0.5 rounded
                        ${getConfidenceColor(message.confidence)}
                      `}>
                        {Math.round(message.confidence * 100)}%
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-foreground">{message?.content}</p>
                </div>
              </div>
            ))}
            
            {conversation?.messages && conversation.messages.length > 3 && (
              <div className="text-center pt-2">
                <span className="text-xs text-muted-foreground">
                  +{conversation.messages.length - 3} mensajes más
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConversationCard;