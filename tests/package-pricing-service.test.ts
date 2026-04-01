import { PackagePricingService } from '../src/domain/services/package-pricing-service';
import { CostCalculator } from '../src/domain/services/cost-calculator';
import { OfferService } from '../src/domain/services/offer-service';
import { Package } from '../src/domain/models/package';

describe('PackagePricingService', () => {
  let packagePricingService: PackagePricingService;

  beforeEach(() => {
    packagePricingService = new PackagePricingService(
      new CostCalculator(),
      new OfferService(),
    );
  });

  it('should calculate package cost with no discount when offer is not applicable', () => {
    const pkg: Package = {
      id: 'PKG1',
      weightInKg: 5,
      distanceInKm: 5,
      offerCode: 'OFR001',
    };

    const result = packagePricingService.calculatePackageCost(100, pkg);

    expect(result).toEqual({
      packageId: 'PKG1',
      discount: 0,
      totalCost: 175,
    });
  });

  it('should calculate package cost with discount when offer is applicable', () => {
    const pkg: Package = {
      id: 'PKG3',
      weightInKg: 10,
      distanceInKm: 100,
      offerCode: 'OFR003',
    };

    const result = packagePricingService.calculatePackageCost(100, pkg);

    expect(result).toEqual({
      packageId: 'PKG3',
      discount: 35,
      totalCost: 665,
    });
  });

  it('should calculate costs for multiple packages', () => {
    const packages: Package[] = [
      {
        id: 'PKG1',
        weightInKg: 5,
        distanceInKm: 5,
        offerCode: 'OFR001',
      },
      {
        id: 'PKG3',
        weightInKg: 10,
        distanceInKm: 100,
        offerCode: 'OFR003',
      },
    ];

    const results = packagePricingService.calculatePackageCosts(100, packages);

    expect(results).toEqual([
      {
        packageId: 'PKG1',
        discount: 0,
        totalCost: 175,
      },
      {
        packageId: 'PKG3',
        discount: 35,
        totalCost: 665,
      },
    ]);
  });
});