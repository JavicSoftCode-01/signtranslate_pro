import OpenAI from 'openai';

/**
 * OpenAI Service for real-time translation and emotion detection
 */
class OpenAIService {
  constructor() {
    this.client = new OpenAI({
      apiKey: import.meta.env.VITE_OPENAI_API_KEY,
      dangerouslyAllowBrowser: true,
    });
  }

  /**
   * Translate sign language description to text with emotion detection
   * @param {string} signDescription - Description of the sign language
   * @param {string} targetLanguage - Target language (e.g., 'es' for Spanish)
   * @returns {Promise<object>} Translation result with emotion
   */
  async translateSignToText(signDescription, targetLanguage = 'es') {
    try {
      const systemPrompt = `
        You are an expert sign language translator and emotion analyst. 
        Translate the given sign language description to ${targetLanguage === 'es' ? 'Spanish' : 'English'} text 
        and detect the emotional state from the context and description.
        
        Respond in this exact JSON format:
        {
          "translation": "translated text here",
          "emotion": "one of: happy, sad, angry, surprised, neutral, confused, excited, worried",
          "confidence": 0.85
        }
      `;

      const response = await this.client.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Sign language description: ${signDescription}` },
        ],
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'translation_response',
            schema: {
              type: 'object',
              properties: {
                translation: { type: 'string' },
                emotion: { type: 'string' },
                confidence: { type: 'number' },
              },
              required: ['translation', 'emotion', 'confidence'],
              additionalProperties: false,
            },
          },
        },
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Error in sign to text translation:', error);
      throw new Error('Translation service temporarily unavailable');
    }
  }

  /**
   * Translate voice/text to sign language description
   * @param {string} text - Input text or speech
   * @param {string} targetLanguage - Target language
   * @returns {Promise<object>} Sign language description with confidence
   */
  async translateTextToSign(text, targetLanguage = 'es') {
    try {
      const systemPrompt = `
        You are an expert sign language instructor. Convert the given text to detailed sign language instructions
        in ${targetLanguage === 'es' ? 'Spanish' : 'English'}.
        
        Provide clear, step-by-step sign descriptions that a person can follow.
        Respond in this exact JSON format:
        {
          "signDescription": "detailed sign language instructions",
          "keyGestures": ["gesture1", "gesture2", "gesture3"],
          "difficulty": "easy|medium|hard",
          "confidence": 0.90
        }
      `;

      const response = await this.client.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Text to convert to signs: ${text}` },
        ],
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'sign_translation_response',
            schema: {
              type: 'object',
              properties: {
                signDescription: { type: 'string' },
                keyGestures: { type: 'array', items: { type: 'string' } },
                difficulty: { type: 'string' },
                confidence: { type: 'number' },
              },
              required: ['signDescription', 'keyGestures', 'difficulty', 'confidence'],
              additionalProperties: false,
            },
          },
        },
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Error in text to sign translation:', error);
      throw new Error('Sign translation service temporarily unavailable');
    }
  }

  /**
   * Analyze emotion from voice transcription
   * @param {string} transcription - Voice transcription text
   * @returns {Promise<object>} Emotion analysis result
   */
  async analyzeEmotionFromVoice(transcription) {
    try {
      const systemPrompt = `
        Analyze the emotional tone and mood from the given text transcription.
        Consider context, word choice, and implied emotions.
        
        Respond in this exact JSON format:
        {
          "emotion": "one of: happy, sad, angry, surprised, neutral, confused, excited, worried",
          "intensity": 0.75,
          "confidence": 0.88,
          "emotionContext": "brief explanation of why this emotion was detected"
        }
      `;

      const response = await this.client.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Analyze emotion from: "${transcription}"` },
        ],
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'emotion_analysis_response',
            schema: {
              type: 'object',
              properties: {
                emotion: { type: 'string' },
                intensity: { type: 'number' },
                confidence: { type: 'number' },
                emotionContext: { type: 'string' },
              },
              required: ['emotion', 'intensity', 'confidence', 'emotionContext'],
              additionalProperties: false,
            },
          },
        },
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Error in emotion analysis:', error);
      throw new Error('Emotion analysis service temporarily unavailable');
    }
  }

  /**
   * Improve translation quality and grammar
   * @param {string} translatedText - Original translation
   * @param {string} targetLanguage - Target language
   * @returns {Promise<object>} Improved translation
   */
  async improveTranslation(translatedText, targetLanguage = 'es') {
    try {
      const systemPrompt = `
        You are a language expert. Improve the given translation by:
        1. Correcting grammar and syntax
        2. Making it more natural and fluent
        3. Maintaining the original meaning
        4. Adapting to ${targetLanguage === 'es' ? 'Spanish' : 'English'} cultural context
        
        Respond in this exact JSON format:
        {
          "improvedTranslation": "improved text here",
          "improvements": ["list of specific improvements made"],
          "confidence": 0.92
        }
      `;

      const response = await this.client.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Improve this translation: "${translatedText}"` },
        ],
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'improved_translation_response',
            schema: {
              type: 'object',
              properties: {
                improvedTranslation: { type: 'string' },
                improvements: { type: 'array', items: { type: 'string' } },
                confidence: { type: 'number' },
              },
              required: ['improvedTranslation', 'improvements', 'confidence'],
              additionalProperties: false,
            },
          },
        },
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Error in translation improvement:', error);
      throw new Error('Translation improvement service temporarily unavailable');
    }
  }
}

// Export singleton instance
const openAIService = new OpenAIService();
export default openAIService;