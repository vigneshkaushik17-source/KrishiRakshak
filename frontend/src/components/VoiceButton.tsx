import React, { useState } from 'react';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  language?: string;
}

export const VoiceInputButton: React.FC<VoiceInputProps> = ({ onTranscript, language }) => {
  const [isListening, setIsListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const { language: currentLang, t } = useLanguage();

  const langToUse = language || currentLang;

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
      alert('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;

      // Select speech recognition language
      if (langToUse === 'kn') recognition.lang = 'kn-IN';
      else if (langToUse === 'hi') recognition.lang = 'hi-IN';
      else recognition.lang = 'en-IN';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          onTranscript(transcript);
        }
      };

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={startListening}
      title={isListening ? t('voice_listening') : t('voice_click_to_speak')}
      className={`p-2.5 rounded-xl transition-all duration-200 flex items-center justify-center ${
        isListening
          ? 'bg-rose-500 text-white animate-pulse shadow-md ring-2 ring-rose-300'
          : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
      }`}
    >
      {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
    </button>
  );
};

interface VoiceSpeakProps {
  text: string;
  language?: string;
}

export const VoiceSpeakButton: React.FC<VoiceSpeakProps> = ({ text, language }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { language: currentLang, t } = useLanguage();

  const langToUse = language || currentLang;

  const speak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Strip markdown formatting symbols before speaking
    const cleanText = text
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/#{1,6}\s?/g, '')
      .replace(/\[(.*?)\]\(.*?\)/g, '$1')
      .replace(/[-*]\s/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    if (langToUse === 'kn') utterance.lang = 'kn-IN';
    else if (langToUse === 'hi') utterance.lang = 'hi-IN';
    else utterance.lang = 'en-IN';

    utterance.rate = 0.95;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={speak}
      title={isSpeaking ? t('voice_stop_speaking') : t('voice_read_aloud')}
      className={`p-1.5 rounded-lg transition text-xs flex items-center gap-1 ${
        isSpeaking
          ? 'bg-amber-100 text-amber-800 animate-pulse'
          : 'text-gray-500 hover:text-emerald-700 hover:bg-emerald-50'
      }`}
    >
      {isSpeaking ? <VolumeX className="w-4 h-4 text-amber-600" /> : <Volume2 className="w-4 h-4" />}
      <span className="hidden sm:inline">{isSpeaking ? t('voice_stop_speaking') : t('voice_read_aloud')}</span>
    </button>
  );
};
