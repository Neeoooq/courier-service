import { PackageCostResult } from '../domain/models/package-cost-result';
import { PackageDeliveryPricingResult } from '../domain/models/package-delivery-pricing-result';

export class OutputFormatter {
  formatProblemOneOutput(results: PackageCostResult[]): string {
    return results
      .map((result) => `${result.packageId} ${result.discount} ${result.totalCost}`)
      .join('\n');
  }

  formatProblemTwoOutput(results: PackageDeliveryPricingResult[]): string {
    return results
      .map(
        (result) =>
          `${result.packageId} ${result.discount} ${result.totalCost} ${result.estimatedDeliveryTimeInHours}`,
      )
      .join('\n');
  }
}