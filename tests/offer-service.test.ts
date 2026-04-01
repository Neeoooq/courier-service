import { OfferService } from '../src/domain/services/offer-service';
import { Package } from '../src/domain/models/package';

describe('OfferService', () => {
  let offerService: OfferService;

  beforeEach(() => {
    offerService = new OfferService();
  });

  it('should return 0 discount for an invalid offer code', () => {
    const pkg: Package = {
      id: 'PKG1',
      weightInKg: 5,
      distanceInKm: 5,
      offerCode: 'INVALID',
    };

    const discount = offerService.calculateDiscount(175, pkg);

    expect(discount).toBe(0);
  });

  it('should return 0 discount when offer code is NA', () => {
    const pkg: Package = {
      id: 'PKG2',
      weightInKg: 155,
      distanceInKm: 95,
      offerCode: 'NA',
    };

    const discount = offerService.calculateDiscount(2125, pkg);

    expect(discount).toBe(0);
  });

  it('should return 0 discount when the package does not meet offer criteria', () => {
    const pkg: Package = {
      id: 'PKG1',
      weightInKg: 5,
      distanceInKm: 5,
      offerCode: 'OFR001',
    };

    const discount = offerService.calculateDiscount(175, pkg);

    expect(discount).toBe(0);
  });

  it('should apply OFR003 discount when criteria are met', () => {
    const pkg: Package = {
      id: 'PKG3',
      weightInKg: 10,
      distanceInKm: 100,
      offerCode: 'OFR003',
    };

    const discount = offerService.calculateDiscount(700, pkg);

    expect(discount).toBe(35);
  });

  it('should apply OFR002 discount when criteria are met', () => {
    const pkg: Package = {
      id: 'PKG4',
      weightInKg: 110,
      distanceInKm: 60,
      offerCode: 'OFR002',
    };

    const discount = offerService.calculateDiscount(1500, pkg);

    expect(discount).toBe(105);
  });

  it('should not apply OFR001 when distance is exactly 200 because the rule is less than 200', () => {
    const pkg: Package = {
      id: 'PKG5',
      weightInKg: 100,
      distanceInKm: 200,
      offerCode: 'OFR001',
    };

    const discount = offerService.calculateDiscount(2100, pkg);

    expect(discount).toBe(0);
  });
});