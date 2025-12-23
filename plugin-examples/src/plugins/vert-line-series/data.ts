import { CustomData } from 'lightweight-charts';

/**
 * VertLine Series Data
 */
export interface VertLineData extends CustomData {
	value: number | null;
	extra?: any;
}
