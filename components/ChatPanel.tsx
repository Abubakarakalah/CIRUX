
import React, { useState, useEffect, useRef } from 'react';
import { Message as MessageType, Role, UserType } from '../types';
import { INTRO_MESSAGE } from '../constants';
import { streamMessage, startChat } from '../services/geminiService';
import Message from './Message';
import InputBar from './InputBar';
import { MenuIcon, XIcon, FileIcon, XCircleIcon } from './icons';

interface ChatPanelProps {
    userType: UserType;
    isLeftNavVisible: boolean;
    setIsLeftNavVisible: (visible: boolean) => void;
    isRightPanelVisible: boolean;
    setIsRightPanelVisible: (visible: boolean) => void;
}

const ChatPanel: React.FC<ChatPanelProps> = ({userType, isLeftNavVisible, setIsLeftNavVisible, isRightPanelVisible, setIsRightPanelVisible}) => {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [attachmentPreview, setAttachmentPreview] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const initializeChat = () => {
    startChat(userType);
    setMessages([{ role: Role.MODEL, content: INTRO_MESSAGE }]);
    setError(null);
    setAttachment(null);
    setAttachmentPreview(null);
  }

  useEffect(() => {
    initializeChat();
  }, [userType]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (userInput: string) => {
    if ((!userInput.trim() && !attachment) || isLoading) return;

    setError(null);
    setIsLoading(true);

    const newUserMessage: MessageType = { 
        role: Role.USER, 
        content: userInput,
        ...(attachment && attachmentPreview && {
            attachment: { name: attachment.name, type: attachment.type, url: attachmentPreview }
        })
    };
    
    setMessages(prev => [...prev, newUserMessage, { role: Role.MODEL, content: '' }]);
    setAttachment(null);
    setAttachmentPreview(null);

    // TODO: Handle actual file upload to a backend here.
    // For now, the AI will just acknowledge the file if the prompt mentions it.
    const messageToSend = attachment 
        ? `${userInput} (Attachment: ${attachment.name})`
        : userInput;

    try {
      const stream = await streamMessage(messageToSend);
      let fullResponse = '';
      for await (const chunk of stream) {
        const chunkText = chunk.text;
        fullResponse += chunkText;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].content = fullResponse;
          return newMessages;
        });
      }
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Error: Could not get a response. ${errorMessage}`);
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1].content = `Sorry, I encountered an error. Please try again.`;
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileSelect = (file: File | null) => {
      if (file) {
          setAttachment(file);
          const previewUrl = URL.createObjectURL(file);
          setAttachmentPreview(previewUrl);
      } else {
          setAttachment(null);
          if (attachmentPreview) {
              URL.revokeObjectURL(attachmentPreview);
          }
          setAttachmentPreview(null);
      }
  }

  return (
    <div className="h-full flex flex-col bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl p-4 sm:p-6">
       <div className="flex items-center justify-between pb-4 border-b border-white/10 md:hidden">
            <button onClick={() => setIsLeftNavVisible(!isLeftNavVisible)} className="p-2 rounded-full hover:bg-white/10">
                {isLeftNavVisible ? <XIcon /> : <MenuIcon />}
            </button>
            <span className="font-bold text-lg uppercase">{userType} View</span>
             <button onClick={() => setIsRightPanelVisible(!isRightPanelVisible)} className="p-2 rounded-full hover:bg-white/10">
                {isRightPanelVisible ? <XIcon /> : <MenuIcon />}
            </button>
        </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="flex flex-col space-y-6">
          {messages.map((msg, index) => (
            <Message key={index} message={msg} />
          ))}
          {isLoading && messages[messages.length - 1].role === Role.MODEL && !messages[messages.length - 1].content && (
              <div className="flex justify-start">
                  <div className="flex items-center space-x-2">
                       <div className="w-3 h-3 bg-teal-400 rounded-full animate-pulse"></div>
                       <div className="w-3 h-3 bg-teal-400 rounded-full animate-pulse animation-delay-200"></div>
                       <div className="w-3 h-3 bg-teal-400 rounded-full animate-pulse animation-delay-400"></div>
                  </div>
              </div>
          )}
          <div ref={chatEndRef} />
        </div>
      </div>
      {error && <p className="text-red-400 text-sm text-center my-2">{error}</p>}
      <div className="mt-auto pt-4">
        {attachmentPreview && attachment && (
            <div className="relative bg-gray-800/50 border border-white/10 rounded-lg p-2 mb-2 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 overflow-hidden">
                    <FileIcon />
                    <span className="truncate text-gray-300">{attachment.name}</span>
                </div>
                <button onClick={() => handleFileSelect(null)} className="p-1 rounded-full hover:bg-white/20">
                    <XCircleIcon />
                </button>
            </div>
        )}
        <InputBar onSendMessage={handleSendMessage} onAttachmentChange={handleFileSelect} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default ChatPanel;