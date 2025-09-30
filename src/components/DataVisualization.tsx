// components/DataVisualization.tsx
import React, { useState } from 'react';
import { BarChart3, LineChart, PieChart, AreaChart, ScatterChart, Download } from 'lucide-react';
import DynamicPlot from './DynamicPlot';

interface DataVisualizationProps {
  data: any[];
  title?: string;
}

const chartTypes = [
  { id: 'bar', label: 'Barras', icon: BarChart3 },
  { id: 'line', label: 'Líneas', icon: LineChart },
  { id: 'pie', label: 'Circular', icon: PieChart },
  { id: 'area', label: 'Áreas', icon: AreaChart },
  { id: 'scatter', label: 'Dispersión', icon: ScatterChart }
];

// Función para formatear números en formato europeo
const formatNumber = (value: any): string => {
  if (value === null || value === undefined) return 'N/A';
  
  if (typeof value === 'number') {
    return value.toLocaleString('es-ES');
  }
  
  // Intentar parsear strings con formato europeo (1.000,00)
  const stringValue = String(value);
  const cleanValue = stringValue.replace(/\./g, '').replace(',', '.');
  const num = parseFloat(cleanValue);
  
  return isNaN(num) ? stringValue : num.toLocaleString('es-ES');
};

const DataVisualization: React.FC<DataVisualizationProps> = ({ data, title = "Visualización de Datos" }) => {
  const [selectedChart, setSelectedChart] = useState('bar');
  const [selectedX, setSelectedX] = useState<string>('');
  const [selectedY, setSelectedY] = useState<string>('');

  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-deepseek-light rounded-lg p-6 border border-gray-200 dark:border-gray-700 text-center">
        <p className="text-gray-500 dark:text-gray-400">No hay datos disponibles para visualizar</p>
      </div>
    );
  }

  const columns = Object.keys(data[0]);
  const numericColumns = columns.filter(col => 
    data.some(item => {
      const value = item[col];
      if (typeof value === 'number') return true;
      if (typeof value === 'string') {
        const num = parseFloat(value.replace(/\./g, '').replace(',', '.'));
        return !isNaN(num);
      }
      return false;
    })
  );

  // Función para exportar datos a CSV
  const exportToCSV = () => {
    const csvContent = [
      columns.join(','),
      ...data.map(row => 
        columns.map(col => {
          const value = row[col];
          if (typeof value === 'string' && value.includes(',')) {
            return `"${value}"`;
          }
          return value;
        }).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${title.replace(/\s+/g, '_')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white dark:bg-deepseek-light rounded-lg p-4 mb-4 border border-gray-200 dark:border-gray-700">
      {/* Header con título y controles */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <h3 className="font-semibold text-gray-800 dark:text-deepseek-text text-lg">{title}</h3>
        
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Botón de exportación */}
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-3 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors text-sm"
            title="Exportar a CSV"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Exportar</span>
          </button>

          {/* Selector de tipo de gráfico */}
          <div className="flex gap-1 bg-gray-100 dark:bg-deepseek-darker rounded-lg p-1">
            {chartTypes.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setSelectedChart(id)}
                className={`p-2 rounded-md flex items-center gap-1 text-sm transition-colors ${
                  selectedChart === id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
                title={label}
              >
                <Icon size={14} />
                <span className="hidden md:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selectores de columnas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Eje X / Categorías
          </label>
          <select
            value={selectedX}
            onChange={(e) => setSelectedX(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-deepseek-dark text-gray-800 dark:text-deepseek-text text-sm"
          >
            <option value="">Seleccionar columna</option>
            {columns.map(col => (
              <option key={col} value={col}>{col}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Eje Y / Valores
          </label>
          <select
            value={selectedY}
            onChange={(e) => setSelectedY(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-deepseek-dark text-gray-800 dark:text-deepseek-text text-sm"
          >
            <option value="">Seleccionar columna</option>
            {numericColumns.map(col => (
              <option key={col} value={col}>{col}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Información de ayuda */}
      {(!selectedX || !selectedY) && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/30 rounded-lg p-3 mb-4">
          <p className="text-blue-700 dark:text-blue-300 text-sm">
            💡 <strong>Selecciona columnas</strong> para generar el gráfico. 
            Elige una columna categórica para el eje X y una numérica para el eje Y.
          </p>
        </div>
      )}

      {/* Gráfico */}
      {selectedX && selectedY && (
        <div className="mb-6">
          <DynamicPlot
            data={data}
            chartType={selectedChart as any}
            xColumn={selectedX}
            yColumn={selectedY}
            title={`${selectedX} vs ${selectedY}`}
          />
        </div>
      )}

      {/* Tabla de datos mejorada */}
      <div className="overflow-x-auto">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-medium text-gray-700 dark:text-deepseek-text text-sm">
            Datos ({data.length} registros)
          </h4>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Mostrando {Math.min(10, data.length)} de {data.length}
          </span>
        </div>
        
        <table className="w-full text-sm bg-gray-50 dark:bg-deepseek-darker rounded-lg">
          <thead>
            <tr className="bg-gray-100 dark:bg-deepseek-dark">
              {columns.map((column) => (
                <th
                  key={column}
                  className="px-4 py-3 text-left font-medium text-gray-700 dark:text-deepseek-text border-b border-gray-200 dark:border-gray-700 text-xs uppercase tracking-wider"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.slice(0, 10).map((row, index) => (
              <tr
                key={index}
                className={`${
                  index % 2 === 0
                    ? 'bg-white dark:bg-deepseek-light'
                    : 'bg-gray-50 dark:bg-deepseek-darker'
                } hover:bg-gray-100 dark:hover:bg-deepseek-dark transition-colors duration-150`}
              >
                {columns.map((column) => (
                  <td
                    key={column}
                    className="px-4 py-3 text-gray-600 dark:text-gray-300 border-b border-gray-100 dark:border-gray-800 text-sm"
                  >
                    {formatNumber(row[column])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        
        {data.length > 10 && (
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            💡 Use la exportación para ver todos los {data.length} registros
          </div>
        )}
      </div>

      {/* Información estadística básica */}
      {selectedY && numericColumns.includes(selectedY) && (
        <div className="mt-4 p-3 bg-gray-50 dark:bg-deepseek-darker rounded-lg">
          <h5 className="font-medium text-gray-700 dark:text-gray-300 text-sm mb-2">
            Estadísticas de {selectedY}
          </h5>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
            <div>
              <span className="text-gray-500 dark:text-gray-400">Total: </span>
              <span className="font-medium">{formatNumber(data.reduce((sum, row) => sum + (parseFloat(String(row[selectedY]).replace(/\./g, '').replace(',', '.')) || 0), 0))}</span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Promedio: </span>
              <span className="font-medium">{formatNumber(data.reduce((sum, row) => sum + (parseFloat(String(row[selectedY]).replace(/\./g, '').replace(',', '.')) || 0), 0) / data.length)}</span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Máx: </span>
              <span className="font-medium">{formatNumber(Math.max(...data.map(row => parseFloat(String(row[selectedY]).replace(/\./g, '').replace(',', '.')) || 0)))}</span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Mín: </span>
              <span className="font-medium">{formatNumber(Math.min(...data.map(row => parseFloat(String(row[selectedY]).replace(/\./g, '').replace(',', '.')) || 0)))}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataVisualization;