// App.tsx (actualizado con rutas)
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import InputArea from './components/InputArea';
import TabSelector from './components/TabSelector';
import Login from './components/Login'; // Nuevo componente
import { useChat } from './hooks/useChat';
import { ThemeProvider } from './contexts/ThemeContext';
import { SidebarProvider } from './contexts/SidebarContext';
import { useSidebar } from './contexts/SidebarContext';

// Tu AppContent original renombrado a MainApp
const MainApp: React.FC = () => {
  const {
    conversations,
    currentConversation,
    isLoading,
    currentTab,
    setCurrentTab,
    createNewConversation,
    selectConversation,
    deleteConversation,
    sendMessage
  } = useChat();

  const { isSidebarOpen } = useSidebar();

  // ✅ Crear una conversación automáticamente al iniciar
  useEffect(() => {
    if (conversations.length === 0) {
      createNewConversation();
    }
  }, [conversations.length, createNewConversation]);

  return (
    <div className="h-screen flex bg-white dark:bg-deepseek-dark text-gray-800 dark:text-deepseek-text transition-colors duration-300">
      <Sidebar
        conversations={conversations}
        currentConversation={currentConversation}
        onNewConversation={createNewConversation}
        onSelectConversation={selectConversation}
        onDeleteConversation={deleteConversation}
      />
      
       {/* Área principal - FONDO COMPLETO */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${
        isSidebarOpen ? 'ml-80' : 'ml-20'
      }`}>
        {/* CONTENEDOR PRINCIPAL CON FONDO COMPLETO */}
        <div className="flex-1 flex flex-col bg-white dark:bg-deepseek-dark">
          
          {/* HEADER SUPERIOR CON SOLO LA IMAGEN */}
          {currentConversation && (
            <div className="border-b border-gray-200 dark:border-gray-700">
              {/* <div className="max-w-6xl mx-auto px-4 py-3">
                <img 
                  src="/images/BSI - LogoBW.png" 
                  alt="DWInsight Logo"
                  className="w-16 h-auto object-cover" // Ajusta el tamaño aquí
                />
              </div> */}
            </div>
          )}
          
          <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col">
            <div className="p-4 pb-0">
              <TabSelector currentTab={currentTab} onTabChange={setCurrentTab} />
            </div>
            
            {/* ChatArea debe expandirse para llenar el espacio */}
            <div className="flex-1">
              <ChatArea
                conversation={currentConversation}
                isLoading={isLoading}
              />
            </div>
            
            <div className="p-4 pt-0">
              <InputArea
                onSendMessage={sendMessage}
                disabled={isLoading || !currentConversation}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Componente App principal con rutas
const App: React.FC = () => {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <Router>
          <Routes>
            {/* Ruta para el login */}
            <Route path="/login" element={<Login />} />
            
            {/* Ruta principal de la aplicación */}
            <Route path="/" element={<MainApp />} />
            
            {/* Redirección para cualquier otra ruta */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </SidebarProvider>
    </ThemeProvider>
  );
};

export default App;