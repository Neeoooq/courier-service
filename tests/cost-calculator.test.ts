import { CostCalculator } from '../src/domain/services/cost-calculator';
import { Package } from '../src/domain/models/package';

describe('CostCalculator', () => {
  let costCalculator: CostCalculator;

  beforeEach(() => {
    costCalculator = new CostCalculator();
  });

  it('should calculate the delivery cost correctly', () => {
    const pkg: Package = {
      id: 'PKG1',
      weightInKg: 5,
      distanceInKm: 5,
      offerCode: 'OFR001',
    };

    const result = costCalculator.calculateBaseCost(100, pkg);

    expect(result).toBe(175);
  });

  it('should calculate the delivery cost correctly for a larger package', () => {
    const pkg: Package = {
      id: 'PKG3',
      weightInKg: 10,
      distanceInKm: 100,
      offerCode: 'OFR003',
    };

    const result = costCalculator.calculateBaseCost(100, pkg);

    expect(result).toBe(700);
  });
});