import { Package } from './package';

export interface Shipment {
  packages: Package[];
  totalWeightInKg: number;
}