import { PackageDeliveryPricingResult } from '../models/package-delivery-pricing-result';
import { DeliveryScheduler } from './delivery-scheduler';
import { PackagePricingService } from './package-pricing-service';
import { Package } from '../models/package';

export class DeliveryEstimationService {
  constructor(
    private readonly packagePricingService: PackagePricingService,
    private readonly deliveryScheduler: DeliveryScheduler,
  ) {}

  estimateDeliveries(
    baseDeliveryCost: number,
    packages: Package[],
    numberOfVehicles: number,
    maxSpeedInKmPerHour: number,
    maxCarriableWeightInKg: number,
  ): PackageDeliveryPricingResult[] {
    const pricingResults = this.packagePricingService.calculatePackageCosts(
      baseDeliveryCost,
      packages,
    );

    const deliveryResults = this.deliveryScheduler.scheduleDeliveries(
      packages,
      numberOfVehicles,
      maxSpeedInKmPerHour,
      maxCarriableWeightInKg,
    );

    const deliveryTimeByPackageId = new Map(
      deliveryResults.map((result) => [result.packageId, result.estimatedDeliveryTimeInHours]),
    );

    return pricingResults.map((pricingResult) => ({
      packageId: pricingResult.packageId,
      discount: pricingResult.discount,
      totalCost: pricingResult.totalCost,
      estimatedDeliveryTimeInHours:
        deliveryTimeByPackageId.get(pricingResult.packageId) ?? 0,
    }));
  }
}