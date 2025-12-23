import { WhitespaceData, createChart } from 'lightweight-charts';
import { generateLineData, shuffleValuesWithLimit } from '../../../sample-data';
import { VertLineSeries } from '../vert-line-series';
import { VertLineData } from '../data';

const chart = ((window as unknown as any).chart = createChart('chart', {
	autoSize: true,
}));

const customSeriesView = new VertLineSeries();
const myCustomSeries = chart.addCustomSeries(customSeriesView, {
	/* Options */
	lineWidth: 2,
});

const data: (VertLineData | WhitespaceData)[] = shuffleValuesWithLimit(generateLineData(100), 10);
myCustomSeries.setData(data);
