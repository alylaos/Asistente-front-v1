// components/Sidebar.tsx - Agregar logo en la sección de conversaciones
import React from 'react';
import { Plus, MessageSquare, Trash2, ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import type { Conversation } from '../types';
import ThemeToggle from './ThemeToggle';
import { useSidebar } from '../contexts/SidebarContext';

interface SidebarProps {
  conversations: Conversation[];
  currentConversation: Conversation | null;
  onNewConversation: () => void;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  conversations,
  currentConversation,
  onNewConversation,
  onSelectConversation,
  onDeleteConversation
}) => {
  const { isSidebarOpen, toggleSidebar } = useSidebar();

  return (
    <>
      {/* Sidebar */}
      <div className={`
        bg-white dark:bg-deepseek-darker 
        text-gray-800 dark:text-deepseek-text 
        flex flex-col h-full fixed left-0 top-0 bottom-0 
        border-r border-gray-200 dark:border-gray-700
        transition-all duration-300 ease-in-out z-50
        ${isSidebarOpen ? 'w-80' : 'w-20'}
      `}>
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0 flex justify-between items-center">
          {isSidebarOpen ? (
            <>
              <button
                onClick={onNewConversation}
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors flex-1 mr-2"
              >
                <Plus size={20} />
                <span className="whitespace-nowrap">Nueva</span>
              </button>
              <button
                onClick={toggleSidebar}
                className="p-2 rounded-lg bg-gray-100 dark:bg-deepseek-light hover:bg-gray-200 dark:hover:bg-deepseek-light transition-colors"
              >
                <ChevronLeft size={20} className="text-gray-600 dark:text-gray-300" />
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center space-y-3 w-full">
              <button
                onClick={toggleSidebar}
                className="p-2 rounded-lg bg-gray-100 dark:bg-deepseek-light hover:bg-gray-200 dark:hover:bg-deepseek-light transition-colors"
              >
                <ChevronRight size={20} className="text-gray-600 dark:text-gray-300" />
              </button>
              <button
                onClick={onNewConversation}
                className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                title="Nueva conversación"
              >
                <Plus size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Contenido del sidebar */}
        {isSidebarOpen && (
          <>
            <div className="flex-1 overflow-y-auto">
              {/* SECCIÓN DE CONVERSACIONES CON LOGO */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                {/* <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm uppercase text-gray-500 dark:text-gray-400 font-semibold">
                    Conversaciones
                  </h3>
                </div> */}
                
                {/* Logo debajo del título "Conversaciones" */}
                <div className="flex justify-center mt-3 mb-4">
                  <img 
                    src="/images/BSI - LogoBW.png" 
                    alt="DWInsight Logo"
                    className="w-28 h-auto object-cover rounded" // Tamaño adecuado para sidebar
                  />
                </div>
              </div>
              
              {conversations.length === 0 ? (
                <div className="text-center text-gray-500 dark:text-gray-400 py-8 px-4">
                  <MessageSquare size={48} className="mx-auto mb-4 opacity-50" />
                  <p className="text-sm">No hay conversaciones</p>
                </div>
              ) : (
                <div className="p-4 space-y-2">
                  {conversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors group ${
                        currentConversation?.id === conversation.id
                          ? 'bg-blue-100 dark:bg-deepseek-light border-l-4 border-blue-500'
                          : 'hover:bg-gray-100 dark:hover:bg-deepseek-light'
                      }`}
                      onClick={() => onSelectConversation(conversation.id)}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium truncate text-sm text-gray-800 dark:text-deepseek-text">
                            {conversation.title}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {conversation.updatedAt.toLocaleDateString()}
                          </p>
                        </div>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteConversation(conversation.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 dark:text-gray-500 hover:text-red-400 ml-2 flex-shrink-0"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex-shrink-0 flex justify-between items-center">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Asistente AI
              </div>
              <ThemeToggle />
            </div>
          </>
        )}
      </div>

      {/* Botón flotante para abrir sidebar cuando está cerrado */}
      {!isSidebarOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed top-4 left-4 z-50 p-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-all duration-300 md:hidden"
        >
          <Menu size={24} />
        </button>
      )}
    </>
  );
};

export default Sidebar;