import React, { useState } from 'react';
import { Bot, Database, BarChart3, ChartBar } from 'lucide-react';
import DataVisualization from './DataVisualization';

interface ApiResponseMessageProps {
  data: any[];
  summary: string;
  recommendation: string;
  sqlQuery?: string;
}

const ApiResponseMessage: React.FC<ApiResponseMessageProps> = ({
  data,
  summary,
  recommendation,
  sqlQuery
}) => {
  const [showVisualization, setShowVisualization] = useState(false);

  return (
    <div className="bg-white dark:bg-deepseek-light rounded-lg p-4 mb-3 shadow-sm dark:shadow-none">
      {/* Resumen principal */}
      <div className="mb-4">
        <p className="text-gray-800 dark:text-deepseek-text">{summary}</p>
      </div>

      {/* Botón para mostrar visualización */}
      {data && data.length > 0 && (
        <div className="mb-4">
          <button
            onClick={() => setShowVisualization(!showVisualization)}
            className="flex items-center gap-2 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
          >
            <ChartBar size={16} />
            {showVisualization ? 'Ocultar gráficos' : 'Mostrar gráficos interactivos'}
          </button>
        </div>
      )}

      {/* Visualización de datos interactiva */}
      {showVisualization && data && data.length > 0 && (
        <div className="mb-4">
          <DataVisualization 
            data={data} 
            title="Exploración de Datos" 
          />
        </div>
      )}

      {/* Tabla de datos (original) */}
      {data && data.length > 0 && !showVisualization && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Database size={14} className="text-blue-600 dark:text-blue-400" />
            <span className="font-medium text-sm text-gray-700 dark:text-deepseek-text">Datos</span>
          </div>
          <div className="bg-gray-50 dark:bg-deepseek-dark rounded-lg p-3 max-h-60 overflow-y-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  {Object.keys(data[0]).map((key) => (
                    <th key={key} className="text-left pb-2 font-medium text-gray-700 dark:text-deepseek-text">
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-800">
                    {Object.values(row).map((value: any, cellIndex) => (
                      <td key={cellIndex} className="py-2 text-gray-600 dark:text-gray-300">
                        {typeof value === 'number' ? value.toLocaleString() : String(value)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recomendación */}
      {recommendation && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800/30">
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 size={14} className="text-blue-600 dark:text-blue-400" />
            <span className="font-medium text-sm text-blue-700 dark:text-blue-300">Recomendación</span>
          </div>
          <p className="text-sm text-blue-600 dark:text-blue-200">{recommendation}</p>
        </div>
      )}

      {/* SQL Query (opcional) */}
      {sqlQuery && (
        <details className="text-xs">
          <summary className="cursor-pointer text-gray-500 dark:text-gray-400 mb-2 hover:text-gray-700 dark:hover:text-gray-300">
            Ver query SQL
          </summary>
          <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg mt-2">
            <code className="whitespace-pre-wrap text-xs text-gray-700 dark:text-gray-300">{sqlQuery}</code>
          </div>
        </details>
      )}
    </div>
  );
};

export default ApiResponseMessage;