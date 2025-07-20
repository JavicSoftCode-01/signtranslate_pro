import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TranslationDisplay = ({ 
  translatedText = '', 
  confidence = 0, 
  emotion = null,
  isProcessing = false,
  onTextToSpeech,
  onClearText,
  onImproveTranslation,
  error = null,
  isAIEnabled = false,
  className = '' 
}) => {
  const [displayText, setDisplayText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [showImproved, setShowImproved] = useState(false);

  const emotionEmojis = {
    happy: '😊',
    sad: '😢',
    angry: '😠',
    surprised: '😲',
    neutral: '😐',
    confused: '😕',
    excited: '🤩',
    worried: '😟'
  };

  const getConfidenceColor = () => {
    if (confidence >= 0.8) return 'text-success';
    if (confidence >= 0.6) return 'text-warning';
    return 'text-error';
  };

  const getConfidenceLabel = () => {
    if (confidence >= 0.8) return 'Alta confianza';
    if (confidence >= 0.6) return 'Confianza media';
    return 'Baja confianza';
  };

  useEffect(() => {
    if (translatedText !== displayText) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setDisplayText(translatedText);
        setIsAnimating(false);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [translatedText, displayText]);

  const handleCopy = async () => {
    if (displayText) {
      try {
        await navigator.clipboard.writeText(displayText);
        // Could add a toast notification here
      } catch (err) {
        console.error('Failed to copy text:', err);
      }
    }
  };

  const handleImprove = async () => {
    if (onImproveTranslation) {
      await onImproveTranslation();
      setShowImproved(true);
      setTimeout(() => setShowImproved(false), 3000);
    }
  };

  return (
    <div className={`bg-surface border border-border rounded-2xl p-6 relative ${className}`}>
      {/* AI Status Badge */}
      {isAIEnabled && (
        <div className="absolute top-3 right-3">
          <div className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
            <Icon name="Brain" size={12} />
            <span>IA</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="MessageSquare" size={20} className="text-primary" />
          <h3 className="font-semibold text-foreground">Traducción</h3>
          {emotion && (
            <div className="flex items-center space-x-1">
              <span className="text-lg">{emotionEmojis[emotion] || '😐'}</span>
              <span className="text-xs text-muted-foreground capitalize">{emotion}</span>
            </div>
          )}
          {showImproved && (
            <div className="flex items-center space-x-1 bg-success/10 text-success px-2 py-1 rounded-full text-xs font-medium">
              <Icon name="Sparkles" size={12} />
              <span>Mejorado</span>
            </div>
          )}
        </div>
        
        {confidence > 0 && (
          <div className="flex items-center space-x-2">
            <div className={`text-xs font-medium ${getConfidenceColor()}`}>
              {getConfidenceLabel()}
            </div>
            <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${
                  confidence >= 0.8 ? 'bg-success' : 
                  confidence >= 0.6 ? 'bg-warning' : 'bg-error'
                }`}
                style={{ width: `${confidence * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground font-mono">
              {Math.round(confidence * 100)}%
            </span>
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-3 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertCircle" size={16} className="text-error" />
            <span className="text-error text-sm font-medium">Error de traducción</span>
          </div>
          <p className="text-error/80 text-xs mt-1">{error}</p>
        </div>
      )}

      {/* Translation Content */}
      <div className="min-h-[120px] mb-4">
        {isProcessing ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Icon name="Brain" size={20} className="animate-pulse text-primary mr-2" />
                <Icon name="Loader2" size={20} className="animate-spin text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">IA procesando traducción...</p>
            </div>
          </div>
        ) : displayText ? (
          <div className={`transition-opacity duration-150 ${isAnimating ? 'opacity-50' : 'opacity-100'}`}>
            <p className="text-lg text-foreground leading-relaxed">
              {displayText}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Icon name="Hand" size={32} className="text-muted-foreground mb-2 mx-auto" />
              <p className="text-muted-foreground">
                Comienza a hacer señas para ver la traducción aquí
              </p>
              {isAIEnabled && (
                <p className="text-xs text-primary mt-1">
                  Potenciado por Inteligencia Artificial
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Action Buttons */}
      {displayText && (
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onTextToSpeech}
              iconName="Volume2"
              iconPosition="left"
            >
              Reproducir
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              iconName="Copy"
              iconPosition="left"
            >
              Copiar
            </Button>

            {isAIEnabled && onImproveTranslation && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleImprove}
                iconName="Sparkles"
                iconPosition="left"
                className="text-primary hover:text-primary"
              >
                Mejorar
              </Button>
            )}
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearText}
            iconName="Trash2"
            iconPosition="left"
          >
            Limpiar
          </Button>
        </div>
      )}

      {/* Real-time Processing Indicator */}
      {isProcessing && (
        <div className="absolute top-4 right-16">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default TranslationDisplay;