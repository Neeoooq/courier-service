import { Package } from './package';

export interface ShipmentCandidate {
  packages: Package[];
  totalWeightInKg: number;
  maxDistanceInKm: number;
}