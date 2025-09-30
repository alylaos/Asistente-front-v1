declare module 'react-plotly.js' {
  import Plotly from 'plotly.js-dist-min';
  import { PlotParams } from 'react-plotly.js';
  
  const Plot: React.ComponentType<PlotParams>;
  export default Plot;
}