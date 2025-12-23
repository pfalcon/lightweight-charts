import {
	CustomSeriesPricePlotValues,
	ICustomSeriesPaneView,
	PaneRendererCustomData,
	WhitespaceData,
	Time,
} from 'lightweight-charts';
import { VertLineSeriesOptions, defaultOptions } from './options';
import { VertLineSeriesRenderer } from './renderer';
import { VertLineData } from './data';

export class VertLineSeries<TData extends VertLineData>
	implements ICustomSeriesPaneView<Time, TData, VertLineSeriesOptions>
{
	_renderer: VertLineSeriesRenderer<TData>;

	constructor() {
		this._renderer = new VertLineSeriesRenderer();
	}

	priceValueBuilder(plotRow: TData): CustomSeriesPricePlotValues {
		// zero at the start because it should draw from zero (like a column)
		return [0, plotRow.value];
	}

	isWhitespace(data: TData | WhitespaceData): data is WhitespaceData {
		return (data as Partial<TData>).value === undefined;
	}

	renderer(): VertLineSeriesRenderer<TData> {
		return this._renderer;
	}

	update(
		data: PaneRendererCustomData<Time, TData>,
		options: VertLineSeriesOptions
	): void {
		this._renderer.update(data, options);
	}

	defaultOptions() {
		return defaultOptions;
	}
}
