import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip } from 'lucide-react';

interface InputAreaProps {
  onSendMessage: (message: string) => void;
  disabled: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ onSendMessage, disabled }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  return (
    <div className="bg-white dark:bg-deepseek-dark p-4">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="flex items-end gap-3 bg-gray-100 dark:bg-deepseek-light rounded-lg p-3">
          <button
            type="button"
            className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 p-2 transition-colors"
            disabled={disabled}
          >
            <Paperclip size={20} />
          </button>
          
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={disabled ? "Selecciona una conversación primero..." : "Escribe tu mensaje..."}
              disabled={disabled}
              rows={1}
              className="w-full bg-transparent text-gray-800 dark:text-deepseek-text resize-none outline-none placeholder-gray-500 dark:placeholder-gray-400 max-h-32"
            />
          </div>
          
          <button
            type="submit"
            disabled={!message.trim() || disabled}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white p-3 rounded-lg transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
        
        {disabled && (
          <div className="text-xs text-yellow-600 dark:text-yellow-400 text-center mt-2">
            Asistente - Respuestas simuladas (sin backend)
          </div>
        )}
      </form>
    </div>
  );
};

export default InputArea;