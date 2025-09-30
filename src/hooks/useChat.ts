import { useState } from 'react';
import type { Conversation, Message } from '../types';
import { mockConversations } from '../data/mockData';
import { sendQueryToAPI } from '../services/apiService';

export const useChat = () => {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTab, setCurrentTab] = useState<'APV' | 'TRASPASOS'>('APV');

  console.log('🔄 useChat renderizado. Current tab:', currentTab);
  console.log('💬 Conversaciones:', conversations.length);
  console.log('🎯 Conversación actual:', currentConversation?.id);
  console.log('⏳ Cargando:', isLoading);

  const createNewConversation = () => {
    console.log('📝 Creando nueva conversación...');
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: 'Nueva conversación',
      createdAt: new Date(),
      updatedAt: new Date(),
      messages: []
    };
    
    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversation(newConversation);
    return newConversation;
  };

  const selectConversation = (conversationId: string) => {
    console.log('🎯 Seleccionando conversación:', conversationId);
    const conversation = conversations.find(c => c.id === conversationId);
    if (conversation) {
      setCurrentConversation(conversation);
      console.log('✅ Conversación seleccionada:', conversation.id);
    } else {
      console.log('❌ Conversación no encontrada:', conversationId);
    }
  };

  const deleteConversation = (conversationId: string) => {
    console.log('🗑️ Eliminando conversación:', conversationId);
    setConversations(prev => prev.filter(c => c.id !== conversationId));
    if (currentConversation?.id === conversationId) {
      setCurrentConversation(null);
      console.log('✅ Conversación actual eliminada');
    }
  };

  const sendMessage = async (text: string) => {
    console.log('📤 Enviando mensaje:', text);
    console.log('📊 Tab seleccionada:', currentTab);
    
    // ✅ Crear conversación automáticamente si no existe
    if (!currentConversation) {
      console.log('⚠️ No hay conversación, creando una nueva...');
      createNewConversation();
      // Esperar un momento para que se cree la conversación
      await new Promise(resolve => setTimeout(resolve, 100));
      console.log('✅ Nueva conversación creada');
    }

    if (!text.trim()) {
      console.log('❌ Texto vacío');
      return;
    }

    // ✅ Asegurar que tenemos conversación actual
    const targetConversation = currentConversation || conversations[0];
    if (!targetConversation) {
      console.log('❌ No hay conversaciones disponibles');
      return;
    }

    console.log('🎯 Conversación objetivo:', targetConversation.id);

    setIsLoading(true);
    console.log('⏳ Cargando...');
    
    // Mensaje del usuario
    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      type: 'text',
      timestamp: new Date()
    };

    console.log('👤 Mensaje usuario creado:', userMessage);

    // Actualizar la conversación
    const updatedConversation: Conversation = {
      ...targetConversation,
      messages: [...targetConversation.messages, userMessage],
      updatedAt: new Date(),
      title: targetConversation.messages.length === 0 ? 
        text.slice(0, 30) + (text.length > 30 ? '...' : '') : 
        targetConversation.title
    };

    console.log('💾 Actualizando conversación con mensaje usuario');
    setConversations(prev => {
      const updated = prev.map(c => c.id === updatedConversation.id ? updatedConversation : c);
      console.log('💾 Conversaciones actualizadas:', updated.length);
      return updated;
    });
    setCurrentConversation(updatedConversation);
    console.log('✅ Conversación actualizada con mensaje usuario');

    try {
      console.log('📡 Llamando a la API...');
      console.log('📋 Historial enviado:', updatedConversation.messages.map(m => ({
        role: m.sender,
        content: m.text
      })));

      // Llamar a la API externa
      const apiResponse = await sendQueryToAPI(updatedConversation.messages, currentTab);
      console.log('✅ Respuesta API recibida:', apiResponse);

      if (apiResponse.success) {
        console.log('🎉 API respondió con éxito');
        // Crear mensaje con la respuesta de la API
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: apiResponse.resumen_natural,
          sender: 'bot',
          type: 'api-response',
          data: apiResponse.dataframe,
          summary: apiResponse.resumen_natural,
          recommendation: apiResponse.recomendacion,
          sqlQuery: apiResponse.sql_generado,
          timestamp: new Date()
        };

        console.log('🤖 Mensaje bot creado:', botMessage);

        const finalConversation: Conversation = {
          ...updatedConversation,
          messages: [...updatedConversation.messages, botMessage],
          updatedAt: new Date()
        };

        console.log('💾 Actualizando conversación con respuesta API');
        setConversations(prev => {
          const updated = prev.map(c => c.id === finalConversation.id ? finalConversation : c);
          console.log('💾 Conversaciones finales:', updated.length);
          console.log('💾 Último mensaje:', updated.find(c => c.id === finalConversation.id)?.messages.slice(-1)[0]);
          return updated;
        });
        
        setCurrentConversation(finalConversation);
        console.log('✅ Conversación actualizada con respuesta API');
        console.log('📊 Mensajes en conversación:', finalConversation.messages.length);
      } else {
        console.error('❌ Error en respuesta API:', apiResponse.error);
        throw new Error(apiResponse.error || 'Error en la respuesta de la API');
      }
    } catch (error) {
      console.error('💥 Error en sendMessage:', error);
      
      // Mensaje de error
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `❌ Error: ${error instanceof Error ? error.message : 'Error desconocido'}`,
        sender: 'bot',
        type: 'text',
        timestamp: new Date()
      };

      console.log('⚠️ Mensaje error creado:', errorMessage);

      const finalConversation: Conversation = {
        ...updatedConversation,
        messages: [...updatedConversation.messages, errorMessage],
        updatedAt: new Date()
      };

      console.log('💾 Actualizando conversación con error');
      setConversations(prev => {
        const updated = prev.map(c => c.id === finalConversation.id ? finalConversation : c);
        console.log('💾 Conversaciones con error:', updated.length);
        return updated;
      });
      setCurrentConversation(finalConversation);
      console.log('✅ Conversación actualizada con error');
    } finally {
      setIsLoading(false);
      console.log('✅ Carga completada');
      console.log('🔄 Estado final - Cargando:', false);
    }
  };

  return {
    conversations,
    currentConversation,
    isLoading,
    currentTab,
    setCurrentTab,
    createNewConversation,
    selectConversation,
    deleteConversation,
    sendMessage
  };
};