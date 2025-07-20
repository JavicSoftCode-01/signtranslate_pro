import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import TranslationStatusIndicator from '../../components/ui/TranslationStatusIndicator';
import AccessibilityToolbar from '../../components/ui/AccessibilityToolbar';
import CameraFeed from './components/CameraFeed';
import TranslationDisplay from './components/TranslationDisplay';
import ModeToggle from './components/ModeToggle';
import VoiceInput from './components/VoiceInput';
import QuickActions from './components/QuickActions';
import SettingsDrawer from './components/SettingsDrawer';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { useRealTimeTranslation } from '../../hooks/useRealTimeTranslation';

const RealTimeTranslationInterface = () => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [currentMode, setCurrentMode] = useState('asl-to-text');
  const [isRecording, setIsRecording] = useState(false);
  const [isVoiceRecording, setIsVoiceRecording] = useState(false);
  const [showSettingsDrawer, setShowSettingsDrawer] = useState(false);
  const [showAccessibilityToolbar, setShowAccessibilityToolbar] = useState(false);
  const [cameraSettings, setCameraSettings] = useState({
    resolution: '720p',
    fps: 30,
    showLandmarks: true
  });

  // Use the real-time translation hook with OpenAI
  const {
    translatedText,
    emotion,
    confidence: confidenceScore,
    processingState,
    error: translationError,
    isLoading,
    processSignLanguage,
    processVoiceInput,
    improveTranslation,
    clearTranslation,
    resetError
  } = useRealTimeTranslation(currentLanguage, isCameraActive || isVoiceRecording);

  useEffect(() => {
    // Load language preference
    const savedLanguage = localStorage.getItem('currentLanguage');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  // Enhanced real-time processing with OpenAI
  useEffect(() => {
    if (isCameraActive && currentMode === 'asl-to-text') {
      const interval = setInterval(() => {
        if (Math.random() > 0.7) {
          // Simulate sign language detection input
          const mockSignDescriptions = [
            'Person waving hand in greeting gesture with smile',
            'Pointing gesture towards self with questioning expression',
            'Thumbs up gesture with positive facial expression',
            'Open palm gesture moving towards chest with grateful expression',
            'Finger pointing gesture with confused facial expression'
          ];
          
          const randomSign = mockSignDescriptions[Math.floor(Math.random() * mockSignDescriptions.length)];
          processSignLanguage(randomSign, 'sign');
        }
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isCameraActive, currentMode, processSignLanguage]);

  const handleCameraToggle = () => {
    setIsCameraActive(!isCameraActive);
    if (!isCameraActive) {
      setConnectionStatus('connecting');
      setTimeout(() => setConnectionStatus('connected'), 1500);
      resetError();
    } else {
      setConnectionStatus('disconnected');
      clearTranslation();
    }
  };

  const handleModeChange = (mode) => {
    setCurrentMode(mode);
    clearTranslation();
  };

  const handleTextToSpeech = () => {
    if (translatedText && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(translatedText);
      utterance.lang = currentLanguage === 'es' ? 'es-ES' : 'en-US';
      speechSynthesis.speak(utterance);
    }
  };

  const handleClearText = () => {
    clearTranslation();
  };

  const handleStartRecording = () => {
    setIsRecording(true);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
  };

  const handleVoiceRecordingToggle = () => {
    setIsVoiceRecording(!isVoiceRecording);
    if (isVoiceRecording) {
      clearTranslation();
    } else {
      resetError();
    }
  };

  const handleTranscriptionUpdate = (transcription) => {
    if ((currentMode === 'voice-to-text' || currentMode === 'bidirectional') && transcription) {
      processVoiceInput(transcription, 'voice');
    }
  };

  const handleImproveTranslation = async () => {
    if (translatedText) {
      await improveTranslation();
    }
  };

  const handlePlayback = async () => {
    // Simulate playback functionality
    return new Promise(resolve => setTimeout(resolve, 3000));
  };

  const handleSaveSession = async () => {
    // Simulate save functionality
    return new Promise(resolve => setTimeout(resolve, 1500));
  };

  const handleResolutionChange = (resolution) => {
    setCameraSettings(prev => ({ ...prev, resolution }));
  };

  const handleFpsChange = (fps) => {
    setCameraSettings(prev => ({ ...prev, fps }));
  };

  const handleLandmarksToggle = () => {
    setCameraSettings(prev => ({ ...prev, showLandmarks: !prev.showLandmarks }));
  };

  return (
    <>
      <Helmet>
        <title>Interfaz de Traducción en Tiempo Real - SignTranslate Pro</title>
        <meta name="description" content="Traduce lenguaje de señas a texto y voz en tiempo real con IA avanzada y detección de emociones." />
        <meta name="keywords" content="traducción, lenguaje de señas, ASL, tiempo real, IA, accesibilidad" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Desktop Sidebar Offset */}
        <div className="lg:ml-60">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-border">
            <div className="px-4 lg:px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="lg:hidden w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <Icon name="Languages" size={20} color="white" />
                  </div>
                  <div>
                    <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
                      Traducción en Tiempo Real
                    </h1>
                    <p className="text-sm text-muted-foreground">
                      Interfaz principal de traducción con IA
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {translationError && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={resetError}
                      className="text-error hover:text-error"
                      iconName="AlertCircle"
                      iconPosition="left"
                    >
                      Error de IA
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowSettingsDrawer(true)}
                    className="lg:hidden"
                    aria-label="Abrir configuración"
                  >
                    <Icon name="Settings" size={20} />
                  </Button>
                </div>
              </div>

              {/* Enhanced Status Indicator */}
              <div className="mt-4">
                <TranslationStatusIndicator
                  connectionStatus={connectionStatus}
                  processingState={processingState}
                  confidenceScore={confidenceScore}
                  hasError={!!translationError}
                  isAIEnabled={true}
                />
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="px-4 lg:px-6 py-6 pb-20 lg:pb-6">
            <div className="max-w-7xl mx-auto">
              {/* Mobile Layout */}
              <div className="lg:hidden space-y-6">
                <CameraFeed
                  isActive={isCameraActive}
                  onToggle={handleCameraToggle}
                  resolution={cameraSettings.resolution}
                  fps={cameraSettings.fps}
                  onResolutionChange={handleResolutionChange}
                  onFpsChange={handleFpsChange}
                  showLandmarks={cameraSettings.showLandmarks}
                  onLandmarksToggle={handleLandmarksToggle}
                  isProcessing={processingState !== 'idle'}
                />

                <TranslationDisplay
                  translatedText={translatedText}
                  confidence={confidenceScore}
                  emotion={emotion}
                  isProcessing={processingState !== 'idle'}
                  onTextToSpeech={handleTextToSpeech}
                  onClearText={handleClearText}
                  onImproveTranslation={handleImproveTranslation}
                  error={translationError}
                  isAIEnabled={true}
                />

                <ModeToggle
                  currentMode={currentMode}
                  onModeChange={handleModeChange}
                  isActive={isCameraActive || isVoiceRecording}
                />

                {(currentMode === 'voice-to-text' || currentMode === 'bidirectional') && (
                  <VoiceInput
                    isRecording={isVoiceRecording}
                    onToggleRecording={handleVoiceRecordingToggle}
                    onTranscriptionUpdate={handleTranscriptionUpdate}
                    isProcessing={processingState !== 'idle'}
                    emotion={emotion}
                  />
                )}

                <QuickActions
                  onStartRecording={handleStartRecording}
                  onStopRecording={handleStopRecording}
                  isRecording={isRecording}
                  onPlayback={handlePlayback}
                  onSaveSession={handleSaveSession}
                  isProcessing={isLoading}
                />
              </div>

              {/* Desktop Layout */}
              <div className="hidden lg:grid lg:grid-cols-3 lg:gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <CameraFeed
                    isActive={isCameraActive}
                    onToggle={handleCameraToggle}
                    resolution={cameraSettings.resolution}
                    fps={cameraSettings.fps}
                    onResolutionChange={handleResolutionChange}
                    onFpsChange={handleFpsChange}
                    showLandmarks={cameraSettings.showLandmarks}
                    onLandmarksToggle={handleLandmarksToggle}
                    isProcessing={processingState !== 'idle'}
                  />

                  <div className="grid grid-cols-1 gap-6">
                    <ModeToggle
                      currentMode={currentMode}
                      onModeChange={handleModeChange}
                      isActive={isCameraActive || isVoiceRecording}
                    />

                    {(currentMode === 'voice-to-text' || currentMode === 'bidirectional') && (
                      <VoiceInput
                        isRecording={isVoiceRecording}
                        onToggleRecording={handleVoiceRecordingToggle}
                        onTranscriptionUpdate={handleTranscriptionUpdate}
                        isProcessing={processingState !== 'idle'}
                        emotion={emotion}
                      />
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <TranslationDisplay
                    translatedText={translatedText}
                    confidence={confidenceScore}
                    emotion={emotion}
                    isProcessing={processingState !== 'idle'}
                    onTextToSpeech={handleTextToSpeech}
                    onClearText={handleClearText}
                    onImproveTranslation={handleImproveTranslation}
                    error={translationError}
                    isAIEnabled={true}
                  />

                  <QuickActions
                    onStartRecording={handleStartRecording}
                    onStopRecording={handleStopRecording}
                    isRecording={isRecording}
                    onPlayback={handlePlayback}
                    onSaveSession={handleSaveSession}
                    isProcessing={isLoading}
                  />
                </div>
              </div>
            </div>
          </main>
        </div>

        {/* Navigation */}
        <BottomTabNavigation />

        {/* Settings Drawer */}
        <SettingsDrawer
          isOpen={showSettingsDrawer}
          onClose={() => setShowSettingsDrawer(false)}
        />

        {/* Accessibility Toolbar */}
        <AccessibilityToolbar
          isVisible={showAccessibilityToolbar}
          onToggle={() => setShowAccessibilityToolbar(!showAccessibilityToolbar)}
        />
      </div>
    </>
  );
};

export default RealTimeTranslationInterface;