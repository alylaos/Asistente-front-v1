export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type: 'text' | 'chart' | 'multiple-charts' | 'api-response';
  chartData?: ChartData;
  chartsData?: ChartData[];
  sqlQuery?: string;
  data?: any[];
  summary?: string;
  recommendation?: string;
}

export interface ChartData {
  chartType: 'bar' | 'line' | 'pie' | 'scatter' | 'area' | 'heatmap' | 'box' | 'histogram' | 'bubble';
  title: string;
  data: {
    labels: string[];
    values: number[];
    values2?: number[];
    categories?: string[];
    sizes?: number[];
    series?: string[];
  };
  config?: {
    stacked?: boolean;
    smooth?: boolean;
    showLabels?: boolean;
    horizontal?: boolean;
    grouped?: boolean;
  };
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  messages: Message[];
}