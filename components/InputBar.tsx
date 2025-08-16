import React, { useState, KeyboardEvent, useRef, ChangeEvent, useEffect } from 'react';
import { SendIcon, MicIcon, AttachmentIcon } from './icons';

// Extend the window interface for the SpeechRecognition API
interface IWindow extends Window {
  SpeechRecognition: any;
  webkitSpeechRecognition: any;
}

interface InputBarProps {
  onSendMessage: (message: string) => void;
  onAttachmentChange: (file: File | null) => void;
  isLoading: boolean;
}

const InputBar: React.FC<InputBarProps> = ({ onSendMessage, onAttachmentChange, isLoading }) => {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as unknown as IWindow).SpeechRecognition || (window as unknown as IWindow).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result) => result.transcript)
          .join('');
        setInput(transcript);
      };
      
      recognitionRef.current = recognition;
    }
  }, []);

  const handleSubmit = () => {
    if ((input.trim() || fileInputRef.current?.files?.length) && !isLoading) {
      onSendMessage(input);
      setInput('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const handleAttachmentClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onAttachmentChange(file);
    }
  };

  const handleMicClick = () => {
    if (!recognitionRef.current) {
      console.log("Speech recognition not supported by this browser.");
      return;
    }
    
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  return (
    <div className="relative">
      <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
      <div className="absolute inset-y-0 left-0 flex items-center pl-3 space-x-2">
        <button
          onClick={handleMicClick}
          className={`p-1 transition-colors ${isListening ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-white'}`}
          aria-label={isListening ? 'Stop listening' : 'Use microphone'}
        >
          <MicIcon />
        </button>
        <button onClick={handleAttachmentClick} className="p-1 text-gray-400 hover:text-white transition-colors" aria-label="Attach file">
          <AttachmentIcon />
        </button>
      </div>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder={isListening ? "Listening..." : "Ask CIRUX anything..."}
        rows={1}
        className="w-full bg-gray-900/50 border border-white/10 rounded-full py-3 pr-16 pl-20 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none overflow-y-auto"
        disabled={isLoading}
      />
      <div className="absolute inset-y-0 right-0 flex items-center pr-2">
        <button
          onClick={handleSubmit}
          disabled={isLoading || (!input.trim() && !fileInputRef.current?.files?.length)}
          aria-label="Send message"
          className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-green-500 text-white flex items-center justify-center transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-400"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <SendIcon />
          )}
        </button>
      </div>
    </div>
  );
};

export default InputBar;
