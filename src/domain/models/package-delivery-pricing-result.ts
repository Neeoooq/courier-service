export interface PackageDeliveryPricingResult {
  packageId: string;
  discount: number;
  totalCost: number;
  estimatedDeliveryTimeInHours: number;
}