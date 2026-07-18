'use client';

import { useEffect, useRef, useState } from 'react';

const PRIMARY_LANGUAGE = 'en-IN';
const ALTERNATE_LANGUAGE = 'hi-IN';

export default function useVoiceSearch({ onResult, onError, continuous = false } = {}) {
  const recognitionRef = useRef(null);
  const [isSupported, setIsSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState(PRIMARY_LANGUAGE);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      return undefined;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = continuous;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;
    recognition.lang = language;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = (event) => {
      setIsListening(false);
      onError?.(event.error || 'Voice search failed');
    };
    recognition.onresult = (event) => {
      let nextTranscript = '';

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        nextTranscript += event.results[index][0].transcript;
      }

      const cleanedTranscript = nextTranscript.trim();
      setTranscript(cleanedTranscript);
      onResult?.(cleanedTranscript, {
        isFinal: event.results[event.results.length - 1]?.isFinal || false,
        language,
      });
    };

    recognitionRef.current = recognition;
    setIsSupported(true);

    return () => {
      recognition.stop();
      recognitionRef.current = null;
    };
  }, [continuous, language, onError, onResult]);

  const startListening = (nextLanguage = language) => {
    const recognition = recognitionRef.current;
    if (!recognition) return false;

    if (isListening) {
      recognition.stop();
    }

    recognition.lang = nextLanguage;
    setLanguage(nextLanguage);
    setTranscript('');
    recognition.start();
    return true;
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    startListening(language === PRIMARY_LANGUAGE ? ALTERNATE_LANGUAGE : PRIMARY_LANGUAGE);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
  };

  return {
    isSupported,
    isListening,
    transcript,
    language,
    startListening,
    stopListening,
    toggleListening,
    setLanguage,
  };
}
