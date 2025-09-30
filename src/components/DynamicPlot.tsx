import React from 'react';
import Plot from 'react-plotly.js';

interface DynamicPlotProps {
  data: any[];
  chartType: 'bar' | 'line' | 'pie' | 'area' | 'scatter';
  xColumn: string;
  yColumn: string;
  title?: string;
}

const DynamicPlot: React.FC<DynamicPlotProps> = ({
  data,
  chartType,
  xColumn,
  yColumn,
  title = 'Gráfico'
}) => {
  if (!data || data.length === 0 || !xColumn || !yColumn) {
    return (
      <div className="bg-gray-100 dark:bg-deepseek-darker rounded-lg p-8 text-center">
        <p className="text-gray-500 dark:text-gray-400">
          Selecciona columnas para generar el gráfico
        </p>
      </div>
    );
  }

  const processedData = processDataForVisualization(data, xColumn, yColumn, chartType);
  const plotData = preparePlotData(processedData, chartType, xColumn, yColumn);

  return (
    <div className="bg-white dark:bg-deepseek-light rounded-lg p-4 border border-gray-200 dark:border-gray-700">
      {data.length > processedData.length && (
        <div className="mb-3 p-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800/30 rounded text-xs text-yellow-700 dark:text-yellow-300">
          💡 Se muestran {processedData.length} de {data.length} puntos para mejor visualización
        </div>
      )}
      
      <Plot
        data={plotData}
        layout={{
          title: {
            text: title,
            font: { size: 16, color: '#374151' }
          },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
          font: { color: '#374151' },
          xaxis: {
            gridcolor: '#e5e7eb',
            title: { 
              text: xColumn,
              standoff: 20 // ← Más separación entre título y etiquetas
            },
            tickangle: -45,
            tickfont: { size: 10 },
            ticklen: 5, // ← Longitud de las marcas del eje
            tickwidth: 1
          },
          yaxis: {
            gridcolor: '#e5e7eb',
            title: { 
              text: yColumn,
              standoff: 20 // ← Más separación entre título y etiquetas
            },
            ticklen: 5, // ← Longitud de las marcas del eje
            tickwidth: 1
          },
          showlegend: true,
          legend: {
            x: 1,
            xanchor: 'right',
            y: 1
          },
          // ↑↑↑ MÁRGENES AUMENTADOS ↓↓↓
          margin: { t: 60, r: 40, b: 100, l: 100 } // ← l: 100 (más espacio izquierdo)
        }}
        config={{
          displayModeBar: true,
          displaylogo: false,
          modeBarButtonsToRemove: ['lasso2d', 'select2d'],
          responsive: true
        }}
        style={{ width: '100%', height: '450px' }}
      />
    </div>
  );
};


// Función para procesar datos y agrupar categorías pequeñas en "Otros"
function processDataForVisualization(data: any[], xColumn: string, yColumn: string, chartType: string) {
  // Límites máximos por tipo de gráfico
  const MAX_POINTS = {
    bar: 6,
    pie: 6,
    area: 7,
    line: 10,   // Límite para gráficos de línea
    scatter: 10 // Límite para gráficos de dispersión
  };

  const maxPoints = MAX_POINTS[chartType as keyof typeof MAX_POINTS] || 10;

  // Para TODOS los tipos de gráfico, aplicar agrupación "Otros" si hay muchas categorías
  return processCategoricalData(data, xColumn, yColumn, maxPoints, chartType);
}

// Procesamiento para TODOS los tipos de gráfico - CON "Otros"
function processCategoricalData(data: any[], xColumn: string, yColumn: string, maxPoints: number, chartType: string) {
  const aggregatedData: { [key: string]: number } = {};

  // Sumar valores por categoría
  data.forEach(item => {
    const category = item[xColumn] || 'Sin categoría';
    const value = typeof item[yColumn] === 'number' 
      ? item[yColumn] 
      : parseFloat(String(item[yColumn]).replace(/\./g, '').replace(',', '.')) || 0;

    if (aggregatedData[category]) {
      aggregatedData[category] += value;
    } else {
      aggregatedData[category] = value;
    }
  });

  // Convertir a array y ordenar por valor descendente
  const sortedData = Object.entries(aggregatedData)
    .map(([category, value]) => ({ [xColumn]: category, [yColumn]: value }))
    .sort((a, b) => b[yColumn] - a[yColumn]);

  // Si hay más categorías que el máximo, agrupar las menores en "Otros"
  if (sortedData.length > maxPoints) {
    const topN = sortedData.slice(0, maxPoints - 1); // Dejar espacio para "Otros"
    const others = sortedData.slice(maxPoints - 1);
    
    const othersSum = others.reduce((sum, item) => sum + item[yColumn], 0);
    
    return [
      ...topN,
      { [xColumn]: `Otros (${others.length} categorías)`, [yColumn]: othersSum }
    ];
  }

  return sortedData;
}

function preparePlotData(data: any[], chartType: string, xColumn: string, yColumn: string) {
  const xValues = data.map(item => item[xColumn]);
  const yValues = data.map(item => {
    const value = item[yColumn];
    return typeof value === 'number' ? value : parseFloat(value) || 0;
  });

  // Colores para las categorías (usando colores de Tailwind)
  const colors = [
    '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', 
    '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#64748b'
  ];

  switch (chartType) {
    case 'bar':
      return [{
        type: 'bar',
        x: xValues,
        y: yValues,
        marker: {
          color: xValues.map((_, index) => colors[index % colors.length]),
          opacity: 0.8
        },
        text: yValues.map(val => val.toLocaleString()),
        textposition: 'auto',
        hoverinfo: 'x+text',
        name: yColumn
      }];

    case 'line':
      return [{
        type: 'scatter',
        mode: 'lines+markers',
        x: xValues,
        y: yValues,
        line: { color: '#10b981', width: 3 },
        marker: { color: '#10b981', size: 8 },
        text: yValues.map((val, i) => 
          `${xValues[i]}: ${val.toLocaleString()}`
        ),
        hoverinfo: 'text',
        name: yColumn
      }];

    case 'pie':
      return [{
        type: 'pie',
        labels: xValues,
        values: yValues,
        textinfo: 'label+percent',
        hoverinfo: 'label+value+percent',
        text: yValues.map(val => val.toLocaleString()),
        hovertemplate: '<b>%{label}</b><br>Valor: %{value:,.2f}<br>Porcentaje: %{percent}<extra></extra>',
        hole: 0.4,
        marker: {
          colors: xValues.map((_, index) => colors[index % colors.length])
        }
      }];

    case 'area':
      return [{
        type: 'scatter',
        mode: 'lines',
        x: xValues,
        y: yValues,
        fill: 'tozeroy',
        line: { color: '#8b5cf6', width: 2 },
        fillcolor: 'rgba(139, 92, 246, 0.2)',
        text: yValues.map((val, i) => 
          `${xValues[i]}: ${val.toLocaleString()}`
        ),
        hoverinfo: 'text',
        name: yColumn
      }];

    case 'scatter':
      return [{
        type: 'scatter',
        mode: 'markers',
        x: xValues,
        y: yValues,
        marker: {
          color: '#ef4444',
          size: 12,
          opacity: 0.7
        },
        text: yValues.map((val, i) => 
          `${xValues[i]}: ${val.toLocaleString()}`
        ),
        hoverinfo: 'text',
        name: yColumn
      }];

    default:
      return [];
  }
}

export default DynamicPlot;