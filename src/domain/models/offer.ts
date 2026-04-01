export interface Offer {
  code: string;
  discountPercentage: number;
  minDistanceInKm?: number;
  maxDistanceInKm?: number;
  minWeightInKg?: number;
  maxWeightInKg?: number;
}