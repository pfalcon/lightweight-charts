import { createChart, LineSeries, UTCTimestamp } from 'lightweight-charts';
import { generateLineData, shuffleValuesWithLimit } from '../../../sample-data';
import { VertLineSeries } from '../vert-line-series';

function tstamp(y: number, m: number, d: number): UTCTimestamp {
    return new Date(Date.UTC(y, m, d, 12, 0, 0, 0)).getTime() / 1000 as UTCTimestamp;
}

const chart = ((window as unknown as any).chart = createChart('chart', {
	autoSize: true,
}));

const customSeriesView = new VertLineSeries();
const myCustomSeries = chart.addCustomSeries(customSeriesView, {
	/* Options */
	lineWidth: 2,
	color: 'grey',
});

myCustomSeries.setData([
    {time: tstamp(2018, 0, 24), value: null, color: 'pink', extra: 'extra'},
    {time: tstamp(2018, 2, 10), value: null, extra: 'extra2'},
]);

const chartSeries = chart.addSeries(LineSeries, {
    lineWidth: 1,
    crosshairMarkerBackgroundColor: 'red',
    crosshairMarkerRadius: 1,
    crosshairMarkerBorderWidth: 1,
});
chartSeries.setData(shuffleValuesWithLimit(generateLineData(100), 10));


chart.subscribeCrosshairMove((param) => {
    console.log("CrosshairMove:", param)
});
