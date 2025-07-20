import { useState, useEffect, useRef, useCallback } from 'react';
import openAIService from '../services/openaiService';

/**
 * Custom hook for real-time translation using OpenAI
 */
export const useRealTimeTranslation = (currentLanguage = 'es', isActive = false) => {
  const [translatedText, setTranslatedText] = useState('');
  const [emotion, setEmotion] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [processingState, setProcessingState] = useState('idle'); // idle, processing, translating, completed
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const processingQueue = useRef([]);
  const lastProcessedTime = useRef(Date.now());
  const debounceTimer = useRef(null);

  /**
   * Process sign language description through OpenAI
   */
  const processSignLanguage = useCallback(async (signDescription) => {
    if (!signDescription || !isActive) return;
    
    try {
      setProcessingState('processing');
      setError(null);
      setIsLoading(true);
      
      const result = await openAIService.translateSignToText(signDescription, currentLanguage);
      
      setTranslatedText(result.translation);
      setEmotion(result.emotion);
      setConfidence(result.confidence);
      setProcessingState('completed');
      
      // Auto-reset to idle after 2 seconds
      setTimeout(() => {
        setProcessingState('idle');
      }, 2000);
      
    } catch (err) {
      console.error('Translation error:', err);
      setError(err.message);
      setProcessingState('idle');
    } finally {
      setIsLoading(false);
    }
  }, [currentLanguage, isActive]);

  /**
   * Process voice input through OpenAI
   */
  const processVoiceInput = useCallback(async (transcription) => {
    if (!transcription || !isActive) return;
    
    try {
      setProcessingState('translating');
      setError(null);
      setIsLoading(true);
      
      // First analyze emotion from voice
      const emotionResult = await openAIService.analyzeEmotionFromVoice(transcription);
      setEmotion(emotionResult.emotion);
      
      // Then get sign description
      const signResult = await openAIService.translateTextToSign(transcription, currentLanguage);
      setTranslatedText(signResult.signDescription);
      setConfidence(signResult.confidence);
      setProcessingState('completed');
      
      setTimeout(() => {
        setProcessingState('idle');
      }, 2000);
      
    } catch (err) {
      console.error('Voice processing error:', err);
      setError(err.message);
      setProcessingState('idle');
    } finally {
      setIsLoading(false);
    }
  }, [currentLanguage, isActive]);

  /**
   * Improve translation quality
   */
  const improveTranslation = useCallback(async () => {
    if (!translatedText) return;
    
    try {
      setIsLoading(true);
      const improved = await openAIService.improveTranslation(translatedText, currentLanguage);
      setTranslatedText(improved.improvedTranslation);
      setConfidence(improved.confidence);
    } catch (err) {
      console.error('Translation improvement error:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [translatedText, currentLanguage]);

  /**
   * Debounced processing to avoid too many API calls
   */
  const debouncedProcess = useCallback((input, type = 'sign') => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    debounceTimer.current = setTimeout(() => {
      if (type === 'sign') {
        processSignLanguage(input);
      } else if (type === 'voice') {
        processVoiceInput(input);
      }
    }, 800); // 800ms debounce
  }, [processSignLanguage, processVoiceInput]);

  /**
   * Clear current translation
   */
  const clearTranslation = useCallback(() => {
    setTranslatedText('');
    setEmotion(null);
    setConfidence(0);
    setProcessingState('idle');
    setError(null);
    
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
  }, []);

  /**
   * Reset error state
   */
  const resetError = useCallback(() => {
    setError(null);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  return {
    // State
    translatedText,
    emotion,
    confidence,
    processingState,
    error,
    isLoading,
    
    // Actions
    processSignLanguage: debouncedProcess,
    processVoiceInput,
    improveTranslation,
    clearTranslation,
    resetError
  };
};

export default useRealTimeTranslation;