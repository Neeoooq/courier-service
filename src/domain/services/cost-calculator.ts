import { Package } from '../models/package';

export class CostCalculator {
  calculateBaseCost(baseDeliveryCost: number, pkg: Package): number {
    return baseDeliveryCost + pkg.weightInKg * 10 + pkg.distanceInKm * 5;
  }
}