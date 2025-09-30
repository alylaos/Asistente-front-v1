import React from 'react';
import { User, Bot, BarChart3, Grid3X3, Database } from 'lucide-react';
import type { Message as MessageType } from '../types';
import ChartMessage from './ChartMessage';
import MultipleChartsMessage from './MultipleChartsMessage';
import ApiResponseMessage from './ApiResponseMessage';

interface MessageProps {
  message: MessageType;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  const getIcon = () => {
    if (isUser) return <User size={16} />;
    if (message.type === 'chart') return <BarChart3 size={16} />;
    if (message.type === 'multiple-charts') return <Grid3X3 size={16} />;
    if (message.type === 'api-response') return <Database size={16} />;
    return <Bot size={16} />;
  };

  const getSenderName = () => {
    if (isUser) return 'Tú';
    if (message.type === 'chart') return 'Asistente (Gráfico)';
    if (message.type === 'multiple-charts') return 'Asistente (Dashboard)';
    if (message.type === 'api-response') return 'Asistente';
    return 'Asistente';
  };

  return (
    <div className={`flex gap-4 p-4 transition-colors duration-300 ${
      isUser ? 'bg-white dark:bg-deepseek-dark' : 'bg-white dark:bg-deepseek-dark'
    }`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? 'bg-blue-600' : 'bg-purple-600'
      }`}>
        {getIcon()}
      </div>
      
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-medium text-sm text-gray-800 dark:text-deepseek-text">
            {getSenderName()}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {message.timestamp.toLocaleTimeString()}
          </span>
        </div>
        
        <div className="text-gray-800 dark:text-deepseek-text text-sm leading-relaxed">
          {/* Mostrar texto del mensaje - SOLO para mensajes simples */}
          {message.text && message.type === 'text' && (
            <p className="mb-3">{message.text}</p>
          )}
          
          {/* Mensajes de API - MOSTRAR SOLO EL COMPONENTE, no el texto duplicado */}
          {message.type === 'api-response' && (
            <ApiResponseMessage
              data={message.data || []}
              summary={message.text || message.summary || ''} // Usar el text como summary
              recommendation={message.recommendation || ''}
              sqlQuery={message.sqlQuery}
            />
          )}
          
          {/* Gráficos */}
          {message.type === 'chart' && message.chartData && (
            <ChartMessage chartData={message.chartData} />
          )}
          
          {message.type === 'multiple-charts' && message.chartsData && (
            <MultipleChartsMessage 
              chartsData={message.chartsData} 
              title="Análisis Completo"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;