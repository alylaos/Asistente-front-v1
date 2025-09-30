import React, { useRef, useEffect } from 'react';
import type{ Conversation } from '../types';
import Message from './Message';
import { Bot } from 'lucide-react';

interface ChatAreaProps {
  conversation: Conversation | null;
  isLoading: boolean;
}

const ChatArea: React.FC<ChatAreaProps> = ({ conversation, isLoading }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation?.messages]);

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white dark:bg-deepseek-dark text-gray-800 dark:text-deepseek-text">
        <div className="text-center pt-20">
          <div className="text-6xl mb-4">🤖</div>
          <h2 className="text-2xl font-bold mb-2">Bienvenido al Asistente</h2>
          <p className="text-gray-600 dark:text-gray-400">Selecciona una conversación o crea una nueva para empezar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col"> {/* ← QUITAR fondo aquí */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto w-full px-4">
          {conversation.messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}
          
          {isLoading && (
            <div className="flex gap-4 p-6 bg-white dark:bg-deepseek-darker rounded-lg my-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                Asistente está escribiendo...
              </div>
            </div>
          )}
        </div>
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatArea;