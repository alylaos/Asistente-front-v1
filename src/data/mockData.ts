import type { Conversation } from '../types';

export const mockConversations: Conversation[] = [
  {
    id: '1',
    title: 'Dashboard Completo de Análisis',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    messages: [
      {
        id: '1-1',
        text: 'Hola, muéstrame un dashboard completo con todos los análisis',
        sender: 'user',
        type: 'chart',
        timestamp: new Date('2024-01-15T10:00:00')
      },
      {
        id: '1-2',
        text: '¡Claro! Aquí tienes un dashboard completo con múltiples visualizaciones de datos:',
        sender: 'bot',
        type: 'multiple-charts',
        chartsData: [
          {
            chartType: 'bar',
            title: 'Ventas Mensuales 2024',
            data: {
              labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
              values: [12000, 19000, 15000, 21000, 18000, 25000],
              series: ['Ventas 2024']
            }
          },
          {
            chartType: 'line',
            title: 'Crecimiento de Usuarios',
            data: {
              labels: ['Q1', 'Q2', 'Q3', 'Q4'],
              values: [150, 220, 310, 450],
              series: ['Usuarios Activos']
            }
          },
          {
            chartType: 'pie',
            title: 'Distribución de Mercado',
            data: {
              labels: ['Retail', 'Tecnología', 'Salud', 'Educación', 'Otros'],
              values: [35, 25, 20, 15, 5]
            }
          },
          {
            chartType: 'area',
            title: 'Tendencia de Ingresos',
            data: {
              labels: ['2019', '2020', '2021', '2022', '2023'],
              values: [50000, 75000, 90000, 120000, 150000]
            }
          }
        ],
        timestamp: new Date('2024-01-15T10:01:00')
      },
      {
        id: '1-3',
        text: '¿Podrías mostrarme más tipos de gráficos?',
        sender: 'user',
        type: 'chart',
        timestamp: new Date('2024-01-15T10:05:00')
      },
      {
        id: '1-4',
        text: 'Por supuesto, aquí tienes más visualizaciones avanzadas:',
        sender: 'bot',
        type: 'multiple-charts',
        chartsData: [
          {
            chartType: 'bar',
            title: 'Comparación de Ventas por Región',
            data: {
              labels: ['Norte', 'Sur', 'Este', 'Oeste'],
              values: [45000, 32000, 28000, 15000],
              values2: [38000, 35000, 22000, 18000],
              series: ['2023', '2024']
            }
          },
          {
            chartType: 'scatter',
            title: 'Correlación Precio vs Demanda',
            data: {
              values: [10, 20, 30, 40, 50],
              values2: [100, 150, 200, 180, 220]
            }
          },
          {
            chartType: 'histogram',
            title: 'Distribución de Edades',
            data: {
              values: [25, 30, 35, 28, 32, 40, 45, 35, 30, 28, 32, 38, 42, 29, 31]
            }
          },
          {
            chartType: 'line',
            title: 'Comparativo Ventas vs Leads',
            data: {
              labels: ['Ene', 'Feb', 'Mar', 'Abr'],
              values: [100, 150, 200, 250],
              values2: [80, 120, 180, 220],
              series: ['Ventas', 'Leads']
            }
          }
        ],
        timestamp: new Date('2024-01-15T10:06:00')
      }
    ]
  },
  {
    id: '2',
    title: 'Gráficos Individuales',
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
    messages: [
      {
        id: '2-1',
        text: 'Muéstrame diferentes gráficos individuales',
        sender: 'user',
        type: 'chart',
        timestamp: new Date('2024-01-14T15:00:00')
      },
      {
        id: '2-2',
        text: 'Aquí tienes un gráfico de barras horizontal:',
        sender: 'bot',
        type: 'chart',
        chartData: {
          chartType: 'bar',
          title: 'Rendimiento por Departamento',
          data: {
            labels: ['Ventas', 'Marketing', 'TI', 'RH', 'Finanzas'],
            values: [85, 92, 78, 88, 95],
            series: ['Eficiencia %']
          },
          config: { horizontal: true }
        },
        timestamp: new Date('2024-01-14T15:01:00')
      },
      {
        id: '2-3',
        text: 'Y un gráfico circular:',
        sender: 'bot',
        type: 'chart',
        chartData: {
          chartType: 'pie',
          title: 'Participación de Productos',
          data: {
            labels: ['Producto A', 'Producto B', 'Producto C', 'Producto D'],
            values: [40, 30, 20, 10]
          }
        },
        timestamp: new Date('2024-01-14T15:02:00')
      },
      {
        id: '2-4',
        text: 'También un gráfico de área:',
        sender: 'bot',
        type: 'chart',
        chartData: {
          chartType: 'area',
          title: 'Crecimiento de Base de Clientes',
          data: {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            values: [1000, 2500, 4000, 6000]
          }
        },
        timestamp: new Date('2024-01-14T15:03:00')
      }
    ]
  }
];