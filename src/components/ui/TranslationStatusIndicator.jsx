import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const TranslationStatusIndicator = ({
  connectionStatus = 'disconnected',
  processingState = 'idle',
  confidenceScore = 0,
  hasError = false,
  isAIEnabled = false,
  className = '', getStatusColor
}) => {
  const [isVisible, setIsVisible] = useState(true);

  const getConnectionStatusConfig = () => {
    switch (connectionStatus) {
      case 'connected':
        return {
          icon: 'Wifi',
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/20',
          label: 'Conectado',
          pulse: false
        };
      case 'connecting':
        return {
          icon: 'Wifi',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          label: 'Conectando...',
          pulse: true
        };
      case 'disconnected':
        return {
          icon: 'WifiOff',
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/20',
          label: 'Desconectado',
          pulse: false
        };
      default:
        return {
          icon: 'Wifi',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          borderColor: 'border-border',
          label: 'Estado desconocido',
          pulse: false
        };
    }
  };

  const getProcessingStateConfig = () => {
    switch (processingState) {
      case 'processing':
        return {
          icon: 'Loader2',
          color: 'text-primary',
          label: 'Procesando...',
          animate: 'animate-spin'
        };
      case 'translating':
        return {
          icon: 'Languages',
          color: 'text-primary',
          label: 'Traduciendo...',
          animate: 'animate-pulse-gentle'
        };
      case 'completed':
        return {
          icon: 'CheckCircle',
          color: 'text-success',
          label: 'Completado',
          animate: ''
        };
      case 'error':
        return {
          icon: 'AlertCircle',
          color: 'text-error',
          label: 'Error',
          animate: ''
        };
      default:
        return {
          icon: 'Circle',
          color: 'text-muted-foreground',
          label: 'Inactivo',
          animate: ''
        };
    }
  };

  const getConfidenceColor = () => {
    if (confidenceScore >= 0.8) return 'text-success';
    if (confidenceScore >= 0.6) return 'text-warning';
    return 'text-error';
  };

  const getConfidenceLabel = () => {
    if (confidenceScore >= 0.8) return 'Alta';
    if (confidenceScore >= 0.6) return 'Media';
    return 'Baja';
  };

  const getMainStatus = () => {
    if (hasError) return { text: 'Error de IA', color: 'text-error', bgColor: 'bg-error/10' };
    if (processingState === 'processing') return { text: 'IA Procesando', color: 'text-primary', bgColor: 'bg-primary/10' };
    if (processingState === 'translating') return { text: 'IA Traduciendo', color: 'text-primary', bgColor: 'bg-primary/10' };
    if (processingState === 'completed') return { text: 'Completado', color: 'text-success', bgColor: 'bg-success/10' };

    switch (connectionStatus) {
      case 'connected':
        return {
          text: isAIEnabled ? 'IA Lista' : 'Conectado',
          color: 'text-success',
          bgColor: 'bg-success/10'
        };
      case 'connecting':
        return { text: 'Conectando', color: 'text-warning', bgColor: 'bg-warning/10' };
      case 'disconnected':
      default:
        return { text: 'Desconectado', color: 'text-muted-foreground', bgColor: 'bg-muted' };
    }
  };

  const mainStatus = getMainStatus();

  useEffect(() => {
    if (processingState === 'completed') {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => setIsVisible(true), 200);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [processingState]);

  return (
    <div className={`flex items-center justify-between p-4 ${mainStatus.bgColor} border border-border/50 rounded-xl ${className}`}>
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${getStatusColor()}`} />
          <span className={`font-medium ${mainStatus.color}`}>
            {mainStatus.text}
          </span>
          {isAIEnabled && !hasError &&
          <div className="flex items-center space-x-1 bg-primary/20 text-primary px-2 py-1 rounded-full text-xs font-medium">
              <Icon name="Brain" size={12} />
              <span>OpenAI</span>
            </div>
          }
        </div>
        
        {/* Processing Animation */}
        {(processingState === 'processing' || processingState === 'translating') &&
        <div className="flex items-center space-x-1">
            <Icon name="Loader2" size={16} className="animate-spin text-primary" />
          </div>
        }
      </div>

      {/* Confidence Score */}
      {confidenceScore > 0 && !hasError &&
      <div className="flex items-center space-x-2 text-sm">
          <span className={`font-medium ${getConfidenceColor()}`}>
            {Math.round(confidenceScore * 100)}%
          </span>
          <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
            <div
            className={`h-full transition-all duration-500 ${
            confidenceScore >= 0.8 ? 'bg-success' :
            confidenceScore >= 0.6 ? 'bg-warning' : 'bg-error'}`
            }
            style={{ width: `${confidenceScore * 100}%` }} />

          </div>
        </div>
      }
    </div>);

};

export default TranslationStatusIndicator;