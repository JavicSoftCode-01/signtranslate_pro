import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AudioPreferencesCard = ({ isExpanded, onToggle, settings, onSettingsChange, speechSynthesis }) => {
  const [isTestingTTS, setIsTestingTTS] = useState(false);
  const [isTestingVoice, setIsTestingVoice] = useState(false);
  const [voiceLevel, setVoiceLevel] = useState(0);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const microphoneRef = useRef(null);

  const voiceOptions = [
  { value: 'es-ES-Standard-A', label: 'Español (España) - Femenina' },
  { value: 'es-ES-Standard-B', label: 'Español (España) - Masculina' },
  { value: 'es-MX-Standard-A', label: 'Español (México) - Femenina' },
  { value: 'es-MX-Standard-B', label: 'Español (México) - Masculina' },
  { value: 'es-AR-Standard-A', label: 'Español (Argentina) - Femenina' }];


  const handleSliderChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: value
    });
  };

  const handleSelectChange = (key, value) => {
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

  const testTTS = () => {
    if ('speechSynthesis' in window) {
      setIsTestingTTS(true);
      const utterance = new SpeechSynthesisUtterance(
        "Hola, esta es una prueba de síntesis de voz. ¿Puedes escuchar claramente?"
      );

      utterance.rate = settings.ttsSpeed;
      utterance.pitch = settings.ttsPitch;
      utterance.volume = settings.ttsVolume;

      utterance.onend = () => setIsTestingTTS(false);
      utterance.onerror = () => setIsTestingTTS(false);

      speechSynthesis.speak(utterance);
    }
  };

  const startVoiceTest = async () => {
    try {
      setIsTestingVoice(true);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      microphoneRef.current = audioContextRef.current.createMediaStreamSource(stream);

      microphoneRef.current.connect(analyserRef.current);
      analyserRef.current.fftSize = 256;

      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const updateLevel = () => {
        if (isTestingVoice) {
          analyserRef.current.getByteFrequencyData(dataArray);
          const average = dataArray.reduce((sum, value) => sum + value, 0) / bufferLength;
          setVoiceLevel(Math.round(average / 255 * 100));
          requestAnimationFrame(updateLevel);
        }
      };

      updateLevel();
    } catch (error) {
      console.error('Error accessing microphone:', error);
      setIsTestingVoice(false);
    }
  };

  const stopVoiceTest = () => {
    setIsTestingVoice(false);
    setVoiceLevel(0);

    if (microphoneRef.current) {
      microphoneRef.current.disconnect();
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-soft">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left focus-visible-ring rounded-xl"
        aria-expanded={isExpanded}
        aria-controls="audio-settings-content">

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Volume2" size={20} className="text-secondary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Preferencias de Audio</h3>
            <p className="text-sm text-muted-foreground">Configura voz y entrada de audio</p>
          </div>
        </div>
        <Icon
          name={isExpanded ? "ChevronUp" : "ChevronDown"}
          size={20}
          className="text-muted-foreground" />

      </button>

      {isExpanded &&
      <div id="audio-settings-content" className="px-6 pb-6 space-y-6">
          {/* TTS Settings */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Speaker" size={16} className="mr-2 text-primary" />
              Síntesis de Voz (TTS)
            </h4>

            <Select
            label="Voz Preferida"
            options={voiceOptions}
            value={settings.preferredVoice}
            onChange={(value) => handleSelectChange('preferredVoice', value)}
            placeholder="Selecciona una voz" />


            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Velocidad
                </label>
                <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={settings.ttsSpeed}
                onChange={(e) => handleSliderChange('ttsSpeed', parseFloat(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                aria-label="Ajustar velocidad de síntesis de voz" />

                <div className="text-xs text-muted-foreground text-center mt-1">
                  {settings.ttsSpeed.toFixed(1)}x
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Tono
                </label>
                <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={settings.ttsPitch}
                onChange={(e) => handleSliderChange('ttsPitch', parseFloat(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                aria-label="Ajustar tono de síntesis de voz" />

                <div className="text-xs text-muted-foreground text-center mt-1">
                  {settings.ttsPitch.toFixed(1)}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Volumen
                </label>
                <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.1"
                value={settings.ttsVolume}
                onChange={(e) => handleSliderChange('ttsVolume', parseFloat(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                aria-label="Ajustar volumen de síntesis de voz" />

                <div className="text-xs text-muted-foreground text-center mt-1">
                  {Math.round(settings.ttsVolume * 100)}%
                </div>
              </div>
            </div>

            <Button
            variant="outline"
            size="sm"
            onClick={testTTS}
            loading={isTestingTTS}
            disabled={isTestingTTS}
            iconName="Play"
            iconPosition="left"
            className="w-full sm:w-auto">

              {isTestingTTS ? "Reproduciendo..." : "Probar Voz"}
            </Button>
          </div>

          {/* Voice Input Settings */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Mic" size={16} className="mr-2 text-accent" />
              Entrada de Voz
            </h4>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Sensibilidad del Micrófono
              </label>
              <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.1"
              value={settings.micSensitivity}
              onChange={(e) => handleSliderChange('micSensitivity', parseFloat(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              aria-label="Ajustar sensibilidad del micrófono" />

              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Baja</span>
                <span className="font-medium text-foreground">
                  {Math.round(settings.micSensitivity * 100)}%
                </span>
                <span>Alta</span>
              </div>
            </div>

            {/* Voice Level Test */}
            <div className="bg-muted/30 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-foreground">Prueba de Micrófono</span>
                <Button
                variant={isTestingVoice ? "destructive" : "outline"}
                size="sm"
                onClick={isTestingVoice ? stopVoiceTest : startVoiceTest}
                iconName={isTestingVoice ? "Square" : "Mic"}
                iconPosition="left">

                  {isTestingVoice ? "Detener" : "Probar"}
                </Button>
              </div>
              
              {isTestingVoice &&
            <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Icon name="Volume2" size={16} className="text-muted-foreground" />
                    <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                      <div
                    className="h-full bg-accent transition-all duration-100"
                    style={{ width: `${voiceLevel}%` }} />

                    </div>
                    <span className="text-xs font-mono text-muted-foreground w-8">
                      {voiceLevel}%
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Habla para ver el nivel de entrada del micrófono
                  </p>
                </div>
            }
            </div>
          </div>

          {/* Audio Feedback Options */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Settings" size={16} className="mr-2 text-success" />
              Opciones de Retroalimentación
            </h4>

            <Checkbox
            label="Sonidos de Confirmación"
            description="Reproducir sonidos cuando se completen traducciones"
            checked={settings.confirmationSounds}
            onChange={(e) => handleToggleChange('confirmationSounds', e.target.checked)} />


            <Checkbox
            label="Lectura Automática"
            description="Leer automáticamente las traducciones completadas"
            checked={settings.autoRead}
            onChange={(e) => handleToggleChange('autoRead', e.target.checked)} />


            <Checkbox
            label="Eco de Entrada"
            description="Repetir lo que se detecta por voz antes de traducir"
            checked={settings.voiceEcho}
            onChange={(e) => handleToggleChange('voiceEcho', e.target.checked)} />


            <Checkbox
            label="Filtro de Ruido"
            description="Reducir ruido de fondo en la entrada de audio"
            checked={settings.noiseReduction}
            onChange={(e) => handleToggleChange('noiseReduction', e.target.checked)} />

          </div>
        </div>
      }
    </div>);

};

export default AudioPreferencesCard;