
import React from 'react';
import { Message as MessageType, Role } from '../types';
import { UserIcon, ModelIcon, FileIcon } from './icons';

interface MessageProps {
  message: MessageType;
}

const AttachmentPreview: React.FC<{ attachment: MessageType['attachment'] }> = ({ attachment }) => {
    if (!attachment) return null;

    const isImage = attachment.type.startsWith('image/');

    return (
        <div className="mt-2 border-t border-white/10 pt-2">
            {isImage ? (
                <img src={attachment.url} alt={attachment.name} className="max-w-xs max-h-48 rounded-lg" />
            ) : (
                <div className="flex items-center gap-2 text-xs p-2 bg-black/20 rounded-lg">
                    <FileIcon />
                    <span>{attachment.name}</span>
                </div>
            )}
        </div>
    );
};

const Message: React.FC<MessageProps> = ({ message }) => {
  const { role, content, attachment } = message;
  const isUser = role === Role.USER;

  const containerClasses = isUser ? 'flex justify-end' : 'flex justify-start';
  const bubbleClasses = isUser
    ? 'bg-indigo-500/30 text-indigo-100 rounded-br-none'
    : 'bg-teal-500/30 text-teal-100 rounded-bl-none';

  return (
    <div className={`${containerClasses} group`}>
      <div className="flex items-start space-x-3 max-w-lg">
        {!isUser && (
          <div className="w-8 h-8 flex-shrink-0 bg-gray-800 rounded-full flex items-center justify-center border-2 border-teal-400 shadow-lg">
            <ModelIcon />
          </div>
        )}
        <div
          className={`px-4 py-3 rounded-2xl ${bubbleClasses} backdrop-blur-sm border border-white/10 shadow-lg transition-all duration-300 group-hover:shadow-xl`}
        >
          {content && <p className="text-sm whitespace-pre-wrap">{content}</p>}
          {attachment && <AttachmentPreview attachment={attachment} />}
        </div>
         {isUser && (
          <div className="w-8 h-8 flex-shrink-0 bg-gray-800 rounded-full flex items-center justify-center border-2 border-indigo-400 shadow-lg">
            <UserIcon />
          </div>
        )}
      </div>
    </div>
  );
};

export default Message;
