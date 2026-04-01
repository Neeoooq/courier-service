import { Package } from '../models/package';
import { PackageCostResult } from '../models/package-cost-result';
import { CostCalculator } from './cost-calculator';
import { OfferService } from './offer-service';

export class PackagePricingService {
  constructor(
    private readonly costCalculator: CostCalculator,
    private readonly offerService: OfferService,
  ) {}

  calculatePackageCost(baseDeliveryCost: number, pkg: Package): PackageCostResult {
    const deliveryCost = this.costCalculator.calculateBaseCost(baseDeliveryCost, pkg);
    const discount = this.offerService.calculateDiscount(deliveryCost, pkg);
    const totalCost = deliveryCost - discount;

    return {
      packageId: pkg.id,
      discount,
      totalCost,
    };
  }

  calculatePackageCosts(baseDeliveryCost: number, packages: Package[]): PackageCostResult[] {
    return packages.map((pkg) => this.calculatePackageCost(baseDeliveryCost, pkg));
  }
}