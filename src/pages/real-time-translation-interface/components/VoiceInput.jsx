import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceInput = ({ 
  isRecording = false, 
  onToggleRecording, 
  onTranscriptionUpdate,
  className = '' 
}) => {
  const [audioLevel, setAudioLevel] = useState(0);
  const [transcription, setTranscription] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [waveformData, setWaveformData] = useState(Array(20).fill(0));
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Mock audio level simulation
  useEffect(() => {
    if (isRecording) {
      const interval = setInterval(() => {
        const newLevel = Math.random() * 100;
        setAudioLevel(newLevel);
        
        // Update waveform data
        setWaveformData(prev => {
          const newData = [...prev.slice(1), newLevel];
          return newData;
        });
        
        // Simulate transcription updates
        if (Math.random() > 0.7) {
          const mockWords = [
            'Hola', 'cómo', 'estás', 'hoy', 'necesito', 'ayuda', 'con', 'la', 'traducción',
            'gracias', 'por', 'tu', 'tiempo', 'espero', 'que', 'funcione', 'bien'
          ];
          const randomWord = mockWords[Math.floor(Math.random() * mockWords.length)];
          setTranscription(prev => {
            const newText = prev ? `${prev} ${randomWord}` : randomWord;
            onTranscriptionUpdate?.(newText);
            return newText;
          });
        }
      }, 100);

      return () => clearInterval(interval);
    } else {
      setAudioLevel(0);
      setWaveformData(Array(20).fill(0));
    }
  }, [isRecording, onTranscriptionUpdate]);

  // Draw waveform
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.clearRect(0, 0, width, height);
    
    if (isRecording) {
      const barWidth = width / waveformData.length;
      
      waveformData.forEach((level, index) => {
        const barHeight = (level / 100) * height * 0.8;
        const x = index * barWidth;
        const y = (height - barHeight) / 2;
        
        // Gradient for bars
        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, '#2563EB');
        gradient.addColorStop(1, '#7C3AED');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x + 1, y, barWidth - 2, barHeight);
      });
    }
  }, [waveformData, isRecording]);

  const handleToggleRecording = () => {
    if (!isRecording) {
      setTranscription('');
      setIsProcessing(false);
    } else {
      setIsProcessing(true);
      // Simulate processing delay
      setTimeout(() => {
        setIsProcessing(false);
      }, 1500);
    }
    onToggleRecording();
  };

  const handleClearTranscription = () => {
    setTranscription('');
    onTranscriptionUpdate?.('');
  };

  return (
    <div className={`bg-surface border border-border rounded-2xl p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Mic" size={20} className="text-secondary" />
          <h3 className="font-semibold text-foreground">Entrada de voz</h3>
        </div>
        
        {isRecording && (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-error rounded-full animate-pulse" />
            <span className="text-xs text-error font-medium">GRABANDO</span>
          </div>
        )}
      </div>

      {/* Waveform Visualization */}
      <div className="mb-4">
        <div className="h-20 bg-muted rounded-lg p-2 flex items-center justify-center">
          {isRecording ? (
            <canvas
              ref={canvasRef}
              width={280}
              height={60}
              className="w-full h-full"
            />
          ) : (
            <div className="text-center">
              <Icon name="Mic" size={24} className="text-muted-foreground mb-1 mx-auto" />
              <p className="text-xs text-muted-foreground">
                Presiona para comenzar a grabar
              </p>
            </div>
          )}
        </div>
        
        {/* Audio Level Indicator */}
        {isRecording && (
          <div className="mt-2 flex items-center space-x-2">
            <Icon name="Volume2" size={16} className="text-muted-foreground" />
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-success to-warning transition-all duration-100"
                style={{ width: `${audioLevel}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground font-mono">
              {Math.round(audioLevel)}%
            </span>
          </div>
        )}
      </div>

      {/* Transcription Display */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-foreground mb-2">
          Transcripción en tiempo real
        </label>
        <div className="min-h-[80px] p-4 bg-muted rounded-lg">
          {isProcessing ? (
            <div className="flex items-center justify-center h-full">
              <Icon name="Loader2" size={20} className="animate-spin text-primary mr-2" />
              <span className="text-sm text-muted-foreground">Procesando audio...</span>
            </div>
          ) : transcription ? (
            <p className="text-foreground leading-relaxed">
              {transcription}
              {isRecording && <span className="animate-pulse">|</span>}
            </p>
          ) : (
            <p className="text-muted-foreground text-sm">
              La transcripción aparecerá aquí mientras hablas...
            </p>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant={isRecording ? "destructive" : "default"}
            size="lg"
            onClick={handleToggleRecording}
            iconName={isRecording ? "Square" : "Mic"}
            iconPosition="left"
            disabled={isProcessing}
          >
            {isRecording ? 'Detener' : 'Grabar'}
          </Button>
          
          {transcription && !isRecording && (
            <Button
              variant="outline"
              size="lg"
              onClick={handleClearTranscription}
              iconName="Trash2"
              iconPosition="left"
            >
              Limpiar
            </Button>
          )}
        </div>
        
        {transcription && (
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigator.clipboard.writeText(transcription)}
              iconName="Copy"
              iconPosition="left"
            >
              Copiar
            </Button>
          </div>
        )}
      </div>

      {/* Recording Tips */}
      {!isRecording && !transcription && (
        <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="Info" size={16} className="text-primary mt-0.5" />
            <div className="text-sm">
              <p className="text-primary font-medium mb-1">Consejos para mejor grabación:</p>
              <ul className="text-primary/80 text-xs space-y-1">
                <li>• Habla claramente y a velocidad normal</li>
                <li>• Mantén el micrófono cerca</li>
                <li>• Evita ruidos de fondo</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceInput;