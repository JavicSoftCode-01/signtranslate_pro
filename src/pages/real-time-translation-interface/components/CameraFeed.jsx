import React, { useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CameraFeed = ({ 
  isActive = false, 
  onToggle, 
  resolution = '720p',
  fps = 30,
  onResolutionChange,
  onFpsChange,
  showLandmarks = true,
  onLandmarksToggle,
  className = '' 
}) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [landmarks, setLandmarks] = useState([]);

  const resolutionOptions = [
    { value: '480p', label: '480p (640x480)', width: 640, height: 480 },
    { value: '720p', label: '720p (1280x720)', width: 1280, height: 720 },
    { value: '1080p', label: '1080p (1920x1080)', width: 1920, height: 1080 }
  ];

  const fpsOptions = [15, 24, 30, 60];

  useEffect(() => {
    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isActive, resolution, fps]);

  useEffect(() => {
    if (isActive && showLandmarks) {
      // Simulate hand landmark detection
      const interval = setInterval(() => {
        const mockLandmarks = generateMockLandmarks();
        setLandmarks(mockLandmarks);
        drawLandmarks(mockLandmarks);
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isActive, showLandmarks]);

  const generateMockLandmarks = () => {
    // Generate mock hand landmarks for demonstration
    const landmarks = [];
    const centerX = 320;
    const centerY = 240;
    
    // Generate 21 hand landmarks (MediaPipe standard)
    for (let i = 0; i < 21; i++) {
      landmarks.push({
        x: centerX + (Math.random() - 0.5) * 200,
        y: centerY + (Math.random() - 0.5) * 200,
        z: Math.random() * 0.1
      });
    }
    
    return landmarks;
  };

  const drawLandmarks = (landmarks) => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    if (!canvas || !video || !landmarks.length) return;

    const ctx = canvas.getContext('2d');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw landmarks
    ctx.fillStyle = '#2563EB';
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2;
    
    landmarks.forEach((landmark, index) => {
      const x = landmark.x * (canvas.width / 640);
      const y = landmark.y * (canvas.height / 480);
      
      // Draw landmark point
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fill();
      
      // Draw landmark number
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '10px Inter';
      ctx.fillText(index.toString(), x + 6, y - 6);
      ctx.fillStyle = '#2563EB';
    });
    
    // Draw connections between landmarks (simplified)
    const connections = [
      [0, 1], [1, 2], [2, 3], [3, 4], // Thumb
      [0, 5], [5, 6], [6, 7], [7, 8], // Index
      [0, 9], [9, 10], [10, 11], [11, 12], // Middle
      [0, 13], [13, 14], [14, 15], [15, 16], // Ring
      [0, 17], [17, 18], [18, 19], [19, 20] // Pinky
    ];
    
    ctx.strokeStyle = '#2563EB';
    connections.forEach(([start, end]) => {
      if (landmarks[start] && landmarks[end]) {
        const startX = landmarks[start].x * (canvas.width / 640);
        const startY = landmarks[start].y * (canvas.height / 480);
        const endX = landmarks[end].x * (canvas.width / 640);
        const endY = landmarks[end].y * (canvas.height / 480);
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }
    });
  };

  const startCamera = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const selectedRes = resolutionOptions.find(r => r.value === resolution);
      const constraints = {
        video: {
          width: { ideal: selectedRes.width },
          height: { ideal: selectedRes.height },
          frameRate: { ideal: fps },
          facingMode: 'user'
        },
        audio: false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError('No se pudo acceder a la cámara. Verifica los permisos.');
      console.error('Camera access error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setLandmarks([]);
  };

  const handleSettingsToggle = () => {
    setShowSettings(!showSettings);
  };

  return (
    <div className={`relative bg-surface border border-border rounded-2xl overflow-hidden ${className}`}>
      {/* Camera Feed */}
      <div className="relative aspect-video bg-muted">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="text-center">
              <Icon name="Loader2" size={32} className="animate-spin text-primary mb-2 mx-auto" />
              <p className="text-sm text-muted-foreground">Iniciando cámara...</p>
            </div>
          </div>
        )}
        
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-error/10">
            <div className="text-center p-6">
              <Icon name="AlertCircle" size={32} className="text-error mb-2 mx-auto" />
              <p className="text-sm text-error mb-4">{error}</p>
              <Button variant="outline" size="sm" onClick={() => startCamera()}>
                Reintentar
              </Button>
            </div>
          </div>
        )}
        
        {!isActive && !isLoading && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="text-center">
              <Icon name="Camera" size={48} className="text-muted-foreground mb-4 mx-auto" />
              <p className="text-muted-foreground mb-4">Cámara desactivada</p>
              <Button variant="default" onClick={onToggle}>
                <Icon name="Play" size={16} className="mr-2" />
                Activar cámara
              </Button>
            </div>
          </div>
        )}
        
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${!isActive ? 'hidden' : ''}`}
        />
        
        {/* Landmark Overlay Canvas */}
        {showLandmarks && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />
        )}
        
        {/* Controls Overlay */}
        {isActive && (
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center px-3 py-1 bg-success/90 text-success-foreground rounded-full text-xs font-medium">
                <div className="w-2 h-2 bg-success-foreground rounded-full mr-2 animate-pulse" />
                EN VIVO
              </div>
              <div className="px-3 py-1 bg-surface/90 text-foreground rounded-full text-xs font-medium">
                {resolution} • {fps}fps
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={onLandmarksToggle}
                className="bg-surface/90 hover:bg-surface"
                aria-label={showLandmarks ? "Ocultar puntos de referencia" : "Mostrar puntos de referencia"}
              >
                <Icon name={showLandmarks ? "Eye" : "EyeOff"} size={16} />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSettingsToggle}
                className="bg-surface/90 hover:bg-surface"
                aria-label="Configuración de cámara"
              >
                <Icon name="Settings" size={16} />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggle}
                className="bg-surface/90 hover:bg-surface"
                aria-label="Detener cámara"
              >
                <Icon name="Square" size={16} />
              </Button>
            </div>
          </div>
        )}
      </div>
      
      {/* Settings Panel */}
      {showSettings && (
        <div className="absolute top-0 right-0 w-80 h-full bg-surface border-l border-border p-4 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Configuración de cámara</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSettingsToggle}
              aria-label="Cerrar configuración"
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
          
          <div className="space-y-4">
            {/* Resolution */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Resolución
              </label>
              <div className="space-y-2">
                {resolutionOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => onResolutionChange(option.value)}
                    className={`
                      w-full text-left px-3 py-2 rounded-lg border transition-colors duration-200
                      ${resolution === option.value
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-surface text-foreground border-border hover:bg-muted'
                      }
                    `}
                  >
                    <div className="text-sm font-medium">{option.label}</div>
                  </button>
                ))}
              </div>
            </div>
            
            {/* FPS */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Fotogramas por segundo
              </label>
              <div className="grid grid-cols-2 gap-2">
                {fpsOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => onFpsChange(option)}
                    className={`
                      px-3 py-2 text-sm rounded-lg border transition-colors duration-200
                      ${fps === option
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-surface text-foreground border-border hover:bg-muted'
                      }
                    `}
                  >
                    {option} fps
                  </button>
                ))}
              </div>
            </div>
            
            {/* Landmarks Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-foreground">
                  Puntos de referencia
                </label>
                <p className="text-xs text-muted-foreground">
                  Mostrar detección de manos
                </p>
              </div>
              <button
                onClick={onLandmarksToggle}
                className={`
                  relative w-11 h-6 rounded-full transition-colors duration-200
                  ${showLandmarks ? 'bg-primary' : 'bg-muted'}
                `}
                role="switch"
                aria-checked={showLandmarks}
              >
                <div className={`
                  absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200
                  ${showLandmarks ? 'translate-x-5' : 'translate-x-0.5'}
                `} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraFeed;