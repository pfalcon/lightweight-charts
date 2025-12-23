import {
	CustomSeriesOptions,
	customSeriesDefaultOptions,
} from 'lightweight-charts';

export interface VertLineSeriesOptions extends CustomSeriesOptions {
	lineWidth: number;
}

export const defaultOptions: VertLineSeriesOptions = {
	...customSeriesDefaultOptions,
	lineWidth: 2,
	lastValueVisible: false,
	priceLineVisible: false,
	baseLineVisible: false,
} as const;
