import { DeliveryEstimationService } from '../src/domain/services/delivery-estimation-service';
import { PackagePricingService } from '../src/domain/services/package-pricing-service';
import { DeliveryScheduler } from '../src/domain/services/delivery-scheduler';
import { CostCalculator } from '../src/domain/services/cost-calculator';
import { OfferService } from '../src/domain/services/offer-service';
import { ShipmentSelector } from '../src/domain/services/shipment-selector';
import { Package } from '../src/domain/models/package';

describe('DeliveryEstimationService', () => {
  let deliveryEstimationService: DeliveryEstimationService;

  beforeEach(() => {
    deliveryEstimationService = new DeliveryEstimationService(
      new PackagePricingService(new CostCalculator(), new OfferService()),
      new DeliveryScheduler(new ShipmentSelector()),
    );
  });

  it('should combine pricing and delivery time results in package input order', () => {
    const packages: Package[] = [
      { id: 'PKG1', weightInKg: 50, distanceInKm: 30, offerCode: 'OFR001' },
      { id: 'PKG2', weightInKg: 75, distanceInKm: 125, offerCode: 'OFR008' },
      { id: 'PKG3', weightInKg: 175, distanceInKm: 100, offerCode: 'OFR003' },
      { id: 'PKG4', weightInKg: 110, distanceInKm: 60, offerCode: 'OFR002' },
      { id: 'PKG5', weightInKg: 155, distanceInKm: 95, offerCode: 'NA' },
    ];

    const result = deliveryEstimationService.estimateDeliveries(100, packages, 2, 70, 200);

    expect(result).toEqual([
      { packageId: 'PKG1', discount: 0, totalCost: 750, estimatedDeliveryTimeInHours: 3.98 },
      { packageId: 'PKG2', discount: 0, totalCost: 1475, estimatedDeliveryTimeInHours: 1.78 },
      { packageId: 'PKG3', discount: 0, totalCost: 2350, estimatedDeliveryTimeInHours: 1.42 },
      { packageId: 'PKG4', discount: 105, totalCost: 1395, estimatedDeliveryTimeInHours: 0.85 },
      { packageId: 'PKG5', discount: 0, totalCost: 2125, estimatedDeliveryTimeInHours: 4.19 },
    ]);
  });
});