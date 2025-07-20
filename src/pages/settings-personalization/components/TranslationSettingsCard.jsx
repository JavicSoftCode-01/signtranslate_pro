import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from 'react-select';

const TranslationSettingsCard = ({ isExpanded, onToggle, settings, onSettingsChange, handleSliderChange }) => {
  const [isTestingMode, setIsTestingMode] = useState(false);
  const [testFeedback, setTestFeedback] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const handleSettingChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: value
    });
  };

  const handleToggleChange = (key, checked) => {
    onSettingsChange({
      ...settings,
      [key]: checked
    });
  };

  const startCameraTest = async () => {
    try {
      setIsTestingMode(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240 }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setTestFeedback('Cámara activada. Realiza gestos para probar la sensibilidad.');
    } catch (error) {
      setTestFeedback('Error al acceder a la cámara. Verifica los permisos.');
    }
  };

  const stopCameraTest = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsTestingMode(false);
    setTestFeedback('');
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left focus-visible-ring rounded-xl"
        aria-expanded={isExpanded}
        aria-controls="translation-settings-content">

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Languages" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Configuración de Traducción</h3>
            <p className="text-sm text-muted-foreground">Ajusta la precisión y comportamiento</p>
          </div>
        </div>
        <Icon
          name={isExpanded ? "ChevronUp" : "ChevronDown"}
          size={20}
          className="text-muted-foreground" />

      </button>

      <div className={`transition-all duration-300 ${isExpanded ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
        <div className="p-6 space-y-6 border-t border-border">
          {/* AI Translation Settings */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Icon name="Brain" size={16} className="text-primary" />
              <h4 className="font-medium text-foreground">Configuración de IA</h4>
              <div className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
                OpenAI
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Sensitivity Control */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-foreground mb-2">
                  <span>Sensibilidad de detección</span>
                  <span className="text-muted-foreground">{Math.round(settings.sensitivity * 100)}%</span>
                </label>
                <input
                  type="range"
                  min="0.3"
                  max="1"
                  step="0.1"
                  value={settings.sensitivity}
                  onChange={(e) => handleSettingChange('sensitivity', parseFloat(e.target.value))}
                  className="w-full" />

                <p className="text-xs text-muted-foreground mt-1">
                  Controla qué tan sensible es la IA para detectar gestos
                </p>
              </div>

              {/* Confidence Threshold */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-foreground mb-2">
                  <span>Umbral de confianza mínimo</span>
                  <span className="text-muted-foreground">{Math.round(settings.confidenceThreshold * 100)}%</span>
                </label>
                <input
                  type="range"
                  min="0.4"
                  max="0.9"
                  step="0.1"
                  value={settings.confidenceThreshold}
                  onChange={(e) => handleSettingChange('confidenceThreshold', parseFloat(e.target.value))}
                  className="w-full" />

                <p className="text-xs text-muted-foreground mt-1">
                  Nivel mínimo de confianza para mostrar traducciones
                </p>
              </div>
            </div>

            {/* AI Features Toggle */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <span className="text-sm font-medium text-foreground">Corrección gramatical inteligente</span>
                  <p className="text-xs text-muted-foreground">La IA mejora automáticamente la gramática</p>
                </div>
                <Checkbox
                  checked={settings.grammarCorrection}
                  onCheckedChange={(checked) => handleSettingChange('grammarCorrection', checked)} />

              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <span className="text-sm font-medium text-foreground">Traducción contextual</span>
                  <p className="text-xs text-muted-foreground">Usa el contexto para mejores traducciones</p>
                </div>
                <Checkbox
                  checked={settings.contextAware}
                  onCheckedChange={(checked) => handleSettingChange('contextAware', checked)} />

              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <span className="text-sm font-medium text-foreground">Detección de emociones</span>
                  <p className="text-xs text-muted-foreground">Identifica el estado emocional en las señas</p>
                </div>
                <Checkbox
                  checked={settings.emotionDetection}
                  onCheckedChange={(checked) => handleSettingChange('emotionDetection', checked)} />

              </div>
            </div>
          </div>

          {/* Performance Mode */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="Zap" size={16} />
              <span>Modo de rendimiento</span>
            </h4>
            <Select
              value={settings.performanceMode}
              onValueChange={(value) => handleSettingChange('performanceMode', value)}>

              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="economy">Económico (menor precisión, más rápido)</SelectItem>
                <SelectItem value="balanced">Equilibrado (recomendado)</SelectItem>
                <SelectItem value="precision">Alta precisión (más lento, mejor calidad)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Ajusta el balance entre velocidad y precisión de la IA
            </p>
          </div>

          {/* Sensitivity Calibration */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Sensibilidad de Detección
              </label>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.1"
                  value={settings.sensitivity}
                  onChange={(e) => handleSliderChange('sensitivity', parseFloat(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                  aria-label="Ajustar sensibilidad de detección" />

                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Baja (0.1)</span>
                  <span className="font-medium text-foreground">
                    Actual: {settings.sensitivity.toFixed(1)}
                  </span>
                  <span>Alta (1.0)</span>
                </div>
              </div>
            </div>

            {/* Camera Test */}
            <div className="bg-muted/30 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-foreground">Prueba en Tiempo Real</span>
                <Button
                  variant={isTestingMode ? "destructive" : "outline"}
                  size="sm"
                  onClick={isTestingMode ? stopCameraTest : startCameraTest}
                  iconName={isTestingMode ? "Square" : "Play"}
                  iconPosition="left">

                  {isTestingMode ? "Detener" : "Probar"}
                </Button>
              </div>
              
              {isTestingMode &&
              <div className="space-y-3">
                  <div className="bg-black rounded-lg overflow-hidden">
                    <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="w-full h-32 object-cover"
                    aria-label="Vista previa de la cámara para pruebas" />

                  </div>
                  {testFeedback &&
                <p className="text-xs text-muted-foreground">{testFeedback}</p>
                }
                </div>
              }
            </div>
          </div>

          {/* Confidence Threshold */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Umbral de Confianza Mínimo
            </label>
            <div className="space-y-3">
              <input
                type="range"
                min="0.3"
                max="0.9"
                step="0.1"
                value={settings.confidenceThreshold}
                onChange={(e) => handleSliderChange('confidenceThreshold', parseFloat(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                aria-label="Ajustar umbral de confianza mínimo" />

              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Permisivo (30%)</span>
                <span className="font-medium text-foreground">
                  {Math.round(settings.confidenceThreshold * 100)}%
                </span>
                <span>Estricto (90%)</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Solo mostrar traducciones con confianza superior al umbral establecido
            </p>
          </div>

          {/* Toggle Options */}
          <div className="space-y-4">
            <Checkbox
              label="Corrección Gramatical Automática"
              description="Mejora la gramática del texto traducido"
              checked={settings.grammarCorrection}
              onChange={(e) => handleToggleChange('grammarCorrection', e.target.checked)} />


            <Checkbox
              label="Contexto Inteligente"
              description="Usa el contexto de la conversación para mejorar traducciones"
              checked={settings.contextAware}
              onChange={(e) => handleToggleChange('contextAware', e.target.checked)} />


            <Checkbox
              label="Detección de Emociones"
              description="Incluye emojis basados en expresiones faciales"
              checked={settings.emotionDetection}
              onChange={(e) => handleToggleChange('emotionDetection', e.target.checked)} />


            <Checkbox
              label="Modo Batch"
              description="Procesa múltiples gestos antes de traducir"
              checked={settings.batchMode}
              onChange={(e) => handleToggleChange('batchMode', e.target.checked)} />

          </div>

          {/* Performance Mode */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Modo de Rendimiento
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
              { value: 'fast', label: 'Rápido', desc: 'Menor precisión, mayor velocidad' },
              { value: 'balanced', label: 'Equilibrado', desc: 'Balance entre velocidad y precisión' },
              { value: 'accurate', label: 'Preciso', desc: 'Máxima precisión, menor velocidad' }].
              map((mode) =>
              <button
                key={mode.value}
                onClick={() => handleSliderChange('performanceMode', mode.value)}
                className={`
                    p-3 rounded-lg border text-left transition-all duration-200 focus-visible-ring
                    ${settings.performanceMode === mode.value ?
                'bg-primary text-primary-foreground border-primary' :
                'bg-surface border-border hover:bg-muted'}
                  `
                }
                aria-pressed={settings.performanceMode === mode.value}>

                  <div className="font-medium text-sm">{mode.label}</div>
                  <div className={`text-xs mt-1 ${
                settings.performanceMode === mode.value ?
                'text-primary-foreground/80' :
                'text-muted-foreground'}`
                }>
                    {mode.desc}
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>);

};

export default TranslationSettingsCard;