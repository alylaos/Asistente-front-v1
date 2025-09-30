import React from 'react';
import Plot from 'react-plotly.js';
import { Download, ExternalLink, BarChart3, LineChart, PieChart } from 'lucide-react';
import type { ChartData } from '../types';

interface ChartMessageProps {
  chartData: ChartData;
}

const ChartMessage: React.FC<ChartMessageProps> = ({ chartData }) => {
  const { chartType, title, data, config } = chartData;

  const handleDownload = () => {
    console.log('Descargando gráfico...');
  };

  const handleFullscreen = () => {
    console.log('Abriendo en pantalla completa...');
  };

  const getChartIcon = () => {
    switch (chartType) {
      case 'bar': return <BarChart3 size={14} />;
      case 'line': return <LineChart size={14} />;
      case 'pie': return <PieChart size={14} />;
      default: return <BarChart3 size={14} />;
    }
  };

  const getChartConfig = () => {
    const baseLayout: Partial<Plotly.Layout> = {
      title: {
        text: title,
        font: {
          color: '#1e293b',
          size: 16
        }
      },
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
      font: {
        color: '#1e293b',
        size: 12
      },
      margin: {
        l: 50,
        r: 30,
        b: 50,
        t: 80,
        pad: 4
      },
      autosize: true,
    };

    // Aplicar colores para tema oscuro
    if (document.documentElement.classList.contains('dark')) {
      baseLayout.title!.font!.color = '#f1f5f9';
      baseLayout.font!.color = '#f1f5f9';
    }

    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#a855f7'];

    switch (chartType) {
      case 'bar':
        const barData: Plotly.Data[] = data.series && data.series.length > 1 ? [
          {
            x: data.labels,
            y: data.values,
            type: 'bar',
            name: data.series[0],
            marker: { color: colors[0] }
          },
          {
            x: data.labels,
            y: data.values2!,
            type: 'bar',
            name: data.series[1],
            marker: { color: colors[1] }
          }
        ] : [
          {
            x: config?.horizontal ? data.values : data.labels,
            y: config?.horizontal ? data.labels : data.values,
            type: 'bar',
            name: data.series?.[0] || 'Valores',
            marker: { color: colors[0], opacity: 0.8 },
            text: data.values.map(v => v.toLocaleString()),
            textposition: 'auto',
          }
        ];

        const barLayout: Partial<Plotly.Layout> = {
          ...baseLayout,
          barmode: config?.stacked ? 'stack' : (config?.grouped ? 'group' : 'relative'),
          xaxis: {
            gridcolor: '#e2e8f0',
            zerolinecolor: '#e2e8f0',
            title: config?.horizontal ? 'Valores' : 'Categorías',
            tickfont: { color: '#1e293b' }
          },
          yaxis: {
            gridcolor: '#e2e8f0',
            zerolinecolor: '#e2e8f0',
            title: config?.horizontal ? 'Categorías' : 'Valores',
            tickfont: { color: '#1e293b' }
          },
          showlegend: data.series && data.series.length > 1
        };

        // Aplicar colores oscuros dinámicamente
        if (document.documentElement.classList.contains('dark')) {
          barLayout.xaxis!.gridcolor = '#334155';
          barLayout.xaxis!.zerolinecolor = '#334155';
          barLayout.xaxis!.tickfont = { color: '#f1f5f9' };
          barLayout.yaxis!.gridcolor = '#334155';
          barLayout.yaxis!.zerolinecolor = '#334155';
          barLayout.yaxis!.tickfont = { color: '#f1f5f9' };
        }

        return { data: barData, layout: barLayout };

      case 'line':
        const lineData: Plotly.Data[] = [
          {
            x: data.labels,
            y: data.values,
            type: 'scatter',
            mode: 'lines+markers',
            name: data.series?.[0] || 'Serie 1',
            line: { color: colors[0], shape: config?.smooth ? 'spline' : 'linear' },
            marker: { color: colors[0], size: 6 }
          }
        ];

        if (data.values2) {
          lineData.push({
            x: data.labels,
            y: data.values2,
            type: 'scatter',
            mode: 'lines+markers',
            name: data.series?.[1] || 'Serie 2',
            line: { color: colors[1], shape: config?.smooth ? 'spline' : 'linear' },
            marker: { color: colors[1], size: 6 }
          });
        }

        const lineLayout: Partial<Plotly.Layout> = {
          ...baseLayout,
          xaxis: { 
            gridcolor: '#e2e8f0',
            title: 'Período',
            tickfont: { color: '#1e293b' }
          },
          yaxis: { 
            gridcolor: '#e2e8f0',
            title: 'Valores',
            tickfont: { color: '#1e293b' }
          },
          showlegend: true
        };

        if (document.documentElement.classList.contains('dark')) {
          lineLayout.xaxis!.gridcolor = '#334155';
          lineLayout.xaxis!.tickfont = { color: '#f1f5f9' };
          lineLayout.yaxis!.gridcolor = '#334155';
          lineLayout.yaxis!.tickfont = { color: '#f1f5f9' };
        }

        return { data: lineData, layout: lineLayout };

      case 'pie':
        const pieData: Plotly.Data[] = [
          {
            labels: data.labels,
            values: data.values,
            type: 'pie',
            hole: config?.showLabels ? 0 : 0.3,
            textinfo: 'label+percent',
            textposition: config?.showLabels ? 'inside' : 'auto',
            marker: { colors },
            hoverinfo: 'label+value+percent'
          }
        ];

        return { data: pieData, layout: baseLayout };

      case 'scatter':
        const scatterData: Plotly.Data[] = [
          {
            x: data.values,
            y: data.values2 || data.values,
            mode: 'markers',
            type: 'scatter',
            name: data.series?.[0] || 'Datos',
            marker: {
              color: colors[0],
              size: 10,
              opacity: 0.7
            }
          }
        ];

        const scatterLayout: Partial<Plotly.Layout> = {
          ...baseLayout,
          xaxis: { 
            gridcolor: '#e2e8f0',
            title: 'Variable X',
            tickfont: { color: '#1e293b' }
          },
          yaxis: { 
            gridcolor: '#e2e8f0',
            title: 'Variable Y',
            tickfont: { color: '#1e293b' }
          }
        };

        if (document.documentElement.classList.contains('dark')) {
          scatterLayout.xaxis!.gridcolor = '#334155';
          scatterLayout.xaxis!.tickfont = { color: '#f1f5f9' };
          scatterLayout.yaxis!.gridcolor = '#334155';
          scatterLayout.yaxis!.tickfont = { color: '#f1f5f9' };
        }

        return { data: scatterData, layout: scatterLayout };

      default:
        // Para tipos no soportados, retornar un gráfico vacío pero válido
        const defaultData: Plotly.Data[] = [{
          x: [],
          y: [],
          type: 'scatter',
          mode: 'markers',
          marker: { color: colors[0] }
        }];

        return { data: defaultData, layout: baseLayout };
    }
  };

  const chartConfig = getChartConfig();

  // Verificar que chartConfig no sea undefined
  if (!chartConfig) {
    return (
      <div className="bg-white dark:bg-deepseek-light rounded-lg p-4 mb-3">
        <div className="text-red-500">Error: Tipo de gráfico no soportado</div>
      </div>
    );
  }

  const { data: plotData, layout } = chartConfig;

  return (
    <div className="bg-white dark:bg-deepseek-light rounded-lg p-4 mb-3 transition-colors duration-300">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          {getChartIcon()}
          <h4 className="font-semibold text-light-text dark:text-deepseek-text text-sm transition-colors duration-300">
            {title}
          </h4>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="p-1 text-gray-500 dark:text-gray-400 hover:text-deepseek-accent transition-colors duration-300"
            title="Descargar gráfico"
          >
            <Download size={14} />
          </button>
          <button
            onClick={handleFullscreen}
            className="p-1 text-gray-500 dark:text-gray-400 hover:text-deepseek-accent transition-colors duration-300"
            title="Ver en pantalla completa"
          >
            <ExternalLink size={14} />
          </button>
        </div>
      </div>
      
      <div className="relative" style={{ height: '300px' }}>
        <Plot
          data={plotData}
          layout={layout}
          config={{
            responsive: true,
            displayModeBar: true,
            displaylogo: false,
            modeBarButtonsToRemove: ['pan2d', 'lasso2d', 'select2d'],
            toImageButtonOptions: {
              format: 'png',
              filename: title,
              height: 600,
              width: 800,
              scale: 2
            }
          }}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
      
      <div className="text-xs text-gray-500 dark:text-gray-400 mt-2 transition-colors duration-300">
        {chartType.toUpperCase()} • Interactivo • Usa los controles para explorar
      </div>
    </div>
  );
};

export default ChartMessage;