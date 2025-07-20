import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import AccessibilityToolbar from '../../components/ui/AccessibilityToolbar';
import TranslationSettingsCard from './components/TranslationSettingsCard';
import AudioPreferencesCard from './components/AudioPreferencesCard';
import VisualSettingsCard from './components/VisualSettingsCard';
import PrivacyControlsCard from './components/PrivacyControlsCard';
import AccountManagementCard from './components/AccountManagementCard';

const SettingsPersonalization = () => {
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState({
    translation: false,
    audio: false,
    visual: false,
    privacy: false,
    account: false
  });
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showAccessibilityToolbar, setShowAccessibilityToolbar] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Settings state
  const [translationSettings, setTranslationSettings] = useState({
    sensitivity: 0.7,
    confidenceThreshold: 0.6,
    grammarCorrection: true,
    contextAware: true,
    emotionDetection: true,
    batchMode: false,
    performanceMode: 'balanced'
  });

  const [audioSettings, setAudioSettings] = useState({
    preferredVoice: 'es-ES-Standard-A',
    ttsSpeed: 1.0,
    ttsPitch: 1.0,
    ttsVolume: 0.8,
    micSensitivity: 0.7,
    confirmationSounds: true,
    autoRead: false,
    voiceEcho: true,
    noiseReduction: true
  });

  const [visualSettings, setVisualSettings] = useState({
    theme: 'light',
    fontSize: 'medium',
    landmarkStyle: 'dots',
    landmarkOpacity: 0.8,
    highContrast: false,
    showGrid: false,
    showConfidence: true,
    smoothAnimations: true,
    autoFullscreen: false,
    accentColor: 'blue'
  });

  const [privacySettings, setPrivacySettings] = useState({
    dataRetention: '3months',
    autoDelete: 'never',
    analyticsOptIn: true,
    saveVideoRecordings: false,
    shareImprovementData: true,
    privacyNotifications: true
  });

  const [accountSettings, setAccountSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    usageReminders: false,
    productUpdates: true
  });

  useEffect(() => {
    // Load saved settings from localStorage
    const savedSettings = localStorage.getItem('signTranslateSettings');
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      setTranslationSettings(prev => ({ ...prev, ...parsed.translation }));
      setAudioSettings(prev => ({ ...prev, ...parsed.audio }));
      setVisualSettings(prev => ({ ...prev, ...parsed.visual }));
      setPrivacySettings(prev => ({ ...prev, ...parsed.privacy }));
      setAccountSettings(prev => ({ ...prev, ...parsed.account }));
    }
  }, []);

  const handleSectionToggle = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleSettingsChange = (section, newSettings) => {
    setHasUnsavedChanges(true);
    
    switch (section) {
      case 'translation':
        setTranslationSettings(newSettings);
        break;
      case 'audio':
        setAudioSettings(newSettings);
        break;
      case 'visual':
        setVisualSettings(newSettings);
        break;
      case 'privacy':
        setPrivacySettings(newSettings);
        break;
      case 'account':
        setAccountSettings(newSettings);
        break;
    }
  };

  const handleSaveSettings = async () => {
    setIsSaving(true);
    
    const allSettings = {
      translation: translationSettings,
      audio: audioSettings,
      visual: visualSettings,
      privacy: privacySettings,
      account: accountSettings,
      lastUpdated: new Date().toISOString()
    };

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      localStorage.setItem('signTranslateSettings', JSON.stringify(allSettings));
      setHasUnsavedChanges(false);
      
      // Show success feedback
      const event = new CustomEvent('showNotification', {
        detail: {
          type: 'success',
          message: 'Configuración guardada exitosamente'
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Error saving settings:', error);
      const event = new CustomEvent('showNotification', {
        detail: {
          type: 'error',
          message: 'Error al guardar la configuración'
        }
      });
      window.dispatchEvent(event);
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetToDefaults = () => {
    if (window.confirm('¿Estás seguro de que quieres restablecer toda la configuración a los valores predeterminados?')) {
      setTranslationSettings({
        sensitivity: 0.7,
        confidenceThreshold: 0.6,
        grammarCorrection: true,
        contextAware: true,
        emotionDetection: true,
        batchMode: false,
        performanceMode: 'balanced'
      });
      
      setAudioSettings({
        preferredVoice: 'es-ES-Standard-A',
        ttsSpeed: 1.0,
        ttsPitch: 1.0,
        ttsVolume: 0.8,
        micSensitivity: 0.7,
        confirmationSounds: true,
        autoRead: false,
        voiceEcho: true,
        noiseReduction: true
      });
      
      setVisualSettings({
        theme: 'light',
        fontSize: 'medium',
        landmarkStyle: 'dots',
        landmarkOpacity: 0.8,
        highContrast: false,
        showGrid: false,
        showConfidence: true,
        smoothAnimations: true,
        autoFullscreen: false,
        accentColor: 'blue'
      });
      
      setPrivacySettings({
        dataRetention: '3months',
        autoDelete: 'never',
        analyticsOptIn: true,
        saveVideoRecordings: false,
        shareImprovementData: true,
        privacyNotifications: true
      });
      
      setAccountSettings({
        emailNotifications: true,
        pushNotifications: true,
        usageReminders: false,
        productUpdates: true
      });
      
      setHasUnsavedChanges(true);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(-1)}
                className="lg:hidden"
                aria-label="Volver atrás"
              >
                <Icon name="ArrowLeft" size={20} />
              </Button>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Settings" size={20} color="white" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-foreground">Configuración</h1>
                  <p className="text-sm text-muted-foreground lg:hidden">Personaliza tu experiencia</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {hasUnsavedChanges && (
                <div className="hidden sm:flex items-center space-x-2 text-warning">
                  <Icon name="AlertCircle" size={16} />
                  <span className="text-sm font-medium">Cambios sin guardar</span>
                </div>
              )}
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleResetToDefaults}
                iconName="RotateCcw"
                iconPosition="left"
                className="hidden sm:flex"
              >
                Restablecer
              </Button>
              
              <Button
                variant="default"
                size="sm"
                onClick={handleSaveSettings}
                loading={isSaving}
                disabled={!hasUnsavedChanges || isSaving}
                iconName="Save"
                iconPosition="left"
              >
                {isSaving ? "Guardando..." : "Guardar"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-4">
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-semibold text-foreground mb-4">Categorías</h2>
                <nav className="space-y-2">
                  {[
                    { key: 'translation', label: 'Traducción', icon: 'Languages' },
                    { key: 'audio', label: 'Audio', icon: 'Volume2' },
                    { key: 'visual', label: 'Visual', icon: 'Eye' },
                    { key: 'privacy', label: 'Privacidad', icon: 'Shield' },
                    { key: 'account', label: 'Cuenta', icon: 'User' }
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => handleSectionToggle(item.key)}
                      className={`
                        w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors duration-200 focus-visible-ring
                        ${expandedSections[item.key]
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                        }
                      `}
                    >
                      <Icon name={item.icon} size={16} className="mr-3" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  ))}
                </nav>
              </div>

              {hasUnsavedChanges && (
                <div className="bg-warning/10 border border-warning/20 rounded-xl p-4">
                  <div className="flex items-start space-x-3">
                    <Icon name="AlertCircle" size={20} className="text-warning mt-0.5" />
                    <div>
                      <p className="font-medium text-warning">Cambios Pendientes</p>
                      <p className="text-sm text-warning/80 mt-1">
                        Tienes cambios sin guardar. No olvides guardar tu configuración.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Settings Content */}
          <div className="lg:col-span-9 space-y-6">
            <TranslationSettingsCard
              isExpanded={expandedSections.translation}
              onToggle={() => handleSectionToggle('translation')}
              settings={translationSettings}
              onSettingsChange={(settings) => handleSettingsChange('translation', settings)}
            />

            <AudioPreferencesCard
              isExpanded={expandedSections.audio}
              onToggle={() => handleSectionToggle('audio')}
              settings={audioSettings}
              onSettingsChange={(settings) => handleSettingsChange('audio', settings)}
            />

            <VisualSettingsCard
              isExpanded={expandedSections.visual}
              onToggle={() => handleSectionToggle('visual')}
              settings={visualSettings}
              onSettingsChange={(settings) => handleSettingsChange('visual', settings)}
            />

            <PrivacyControlsCard
              isExpanded={expandedSections.privacy}
              onToggle={() => handleSectionToggle('privacy')}
              settings={privacySettings}
              onSettingsChange={(settings) => handleSettingsChange('privacy', settings)}
            />

            <AccountManagementCard
              isExpanded={expandedSections.account}
              onToggle={() => handleSectionToggle('account')}
              settings={accountSettings}
              onSettingsChange={(settings) => handleSettingsChange('account', settings)}
            />
          </div>
        </div>

        {/* Mobile Save Button */}
        {hasUnsavedChanges && (
          <div className="lg:hidden fixed bottom-20 left-4 right-4 z-40">
            <div className="bg-surface border border-border rounded-xl p-4 shadow-soft-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-warning">
                  <Icon name="AlertCircle" size={16} />
                  <span className="text-sm font-medium">Cambios sin guardar</span>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleResetToDefaults}
                    iconName="RotateCcw"
                  >
                    Restablecer
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleSaveSettings}
                    loading={isSaving}
                    disabled={isSaving}
                    iconName="Save"
                    iconPosition="left"
                  >
                    Guardar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Navigation */}
      <BottomTabNavigation />
      
      {/* Accessibility Toolbar */}
      <AccessibilityToolbar
        isVisible={showAccessibilityToolbar}
        onToggle={() => setShowAccessibilityToolbar(!showAccessibilityToolbar)}
      />
    </div>
  );
};

export default SettingsPersonalization;