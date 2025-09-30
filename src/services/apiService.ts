import type { Message } from '../types';

const CLOUD_FUNCTION_URL = 'https://us-central1-rosy-sky-364021.cloudfunctions.net/api-function';

export interface ApiResponse {
  success: boolean;
  sql_generado?: string;
  dataframe: any[];
  resumen_natural: string;
  recomendacion: string;
  error?: string;
}

export const sendQueryToAPI = async (
  conversationHistory: Message[],
  tabName: 'APV' | 'TRASPASOS'
): Promise<ApiResponse> => {
  try {
    console.log('🌐 Enviando petición a:', CLOUD_FUNCTION_URL);
    
    // Preparar payload para la API
    const payload = {
      history: conversationHistory.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text
      })),
      tab: tabName
    };

    console.log('📦 Payload enviado:', JSON.stringify(payload, null, 2));

    const response = await fetch(CLOUD_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    console.log('📨 Status respuesta:', response.status);
    console.log('📨 OK:', response.ok);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Error response:', errorText);
      throw new Error(`Error HTTP: ${response.status} - ${errorText}`);
    }

    const data: ApiResponse = await response.json();
    console.log('📊 Data recibida:', data);
    return data;

  } catch (error) {
    console.error('💥 Error en sendQueryToAPI:', error);
    if (error instanceof Error) {
      console.error('💥 Error message:', error.message);
      console.error('💥 Error stack:', error.stack);
    }
    throw new Error('No se pudo conectar con el servidor. Intenta nuevamente.');
  }
};