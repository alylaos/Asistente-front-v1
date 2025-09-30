import React from 'react';
import { Grid3X3, Download } from 'lucide-react';
import type { ChartData } from '../types';
import ChartMessage from './ChartMessage';

interface MultipleChartsMessageProps {
  chartsData: ChartData[];
  title: string;
}

const MultipleChartsMessage: React.FC<MultipleChartsMessageProps> = ({ 
  chartsData, 
  title = "Dashboard de Análisis" 
}) => {
  return (
    <div className="bg-white dark:bg-deepseek-light rounded-lg p-4 mb-3 transition-colors duration-300">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <Grid3X3 size={16} className="text-light-text dark:text-deepseek-text" />
          <h4 className="font-semibold text-light-text dark:text-deepseek-text transition-colors duration-300">
            {title}
          </h4>
        </div>
        <button
          className="p-1 text-gray-500 dark:text-gray-400 hover:text-deepseek-accent transition-colors duration-300"
          title="Descargar dashboard"
        >
          <Download size={14} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {chartsData.map((chartData, index) => (
          <div key={index} className="bg-light-secondary dark:bg-deepseek-darker rounded-lg p-3 transition-colors duration-300">
            <ChartMessage chartData={chartData} />
          </div>
        ))}
      </div>

      <div className="text-xs text-gray-500 dark:text-gray-400 mt-3 text-center transition-colors duration-300">
        📊 Dashboard interactivo • {chartsData.length} gráficos • Explora cada visualización
      </div>
    </div>
  );
};

export default MultipleChartsMessage;