import {
	BitmapCoordinatesRenderingScope,
	CanvasRenderingTarget2D,
} from 'fancy-canvas';
import {
	ICustomSeriesPaneRenderer,
	PaneRendererCustomData,
	PriceToCoordinateConverter,
	Time,
} from 'lightweight-charts';
import { VertLineData } from './data';
import { VertLineSeriesOptions } from './options';
import {
	positionsLine,
} from '../../helpers/dimensions/positions';

export class VertLineSeriesRenderer<TData extends VertLineData>
	implements ICustomSeriesPaneRenderer
{
	_data: PaneRendererCustomData<Time, TData> | null = null;
	_options: VertLineSeriesOptions | null = null;

	draw(
		target: CanvasRenderingTarget2D,
		priceConverter: PriceToCoordinateConverter
	): void {
		target.useBitmapCoordinateSpace(scope =>
			this._drawImpl(scope, priceConverter)
		);
	}

	update(
		data: PaneRendererCustomData<Time, TData>,
		options: VertLineSeriesOptions
	): void {
		this._data = data;
		this._options = options;
	}

	_drawImpl(
		renderingScope: BitmapCoordinatesRenderingScope,
		_priceToCoordinate: PriceToCoordinateConverter
	): void {
		if (
			this._data === null ||
			this._data.bars.length === 0 ||
			this._data.visibleRange === null ||
			this._options === null
		) {
			return;
		}
		const options = this._options;
		const bars = this._data.bars;

		const lineWidth = Math.min(this._options.lineWidth, this._data.barSpacing);

		for (
			let i = this._data.visibleRange.from;
			i < this._data.visibleRange.to;
			i++
		) {
			const bar = bars[i];
			const xPosition = positionsLine(
				bar.x,
				renderingScope.horizontalPixelRatio,
				lineWidth
			);
			renderingScope.context.beginPath();
			renderingScope.context.fillStyle = bar.barColor ?? options.color;
			renderingScope.context.fillRect(
				xPosition.position,
				0,
				xPosition.length,
				renderingScope.bitmapSize.height
			);
			renderingScope.context.fill();
		}
	}
}
