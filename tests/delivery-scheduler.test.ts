import { DeliveryScheduler } from '../src/domain/services/delivery-scheduler';
import { ShipmentSelector } from '../src/domain/services/shipment-selector';
import { Package } from '../src/domain/models/package';

describe('DeliveryScheduler', () => {
  let deliveryScheduler: DeliveryScheduler;

  beforeEach(() => {
    deliveryScheduler = new DeliveryScheduler(new ShipmentSelector());
  });

  it('should calculate estimated delivery times for the sample problem two scenario', () => {
    const packages: Package[] = [
      { id: 'PKG1', weightInKg: 50, distanceInKm: 30, offerCode: 'OFR001' },
      { id: 'PKG2', weightInKg: 75, distanceInKm: 125, offerCode: 'OFR008' },
      { id: 'PKG3', weightInKg: 175, distanceInKm: 100, offerCode: 'OFR003' },
      { id: 'PKG4', weightInKg: 110, distanceInKm: 60, offerCode: 'OFR002' },
      { id: 'PKG5', weightInKg: 155, distanceInKm: 95, offerCode: 'NA' },
    ];

    const result = deliveryScheduler.scheduleDeliveries(packages, 2, 70, 200);

    expect(result).toEqual(
      expect.arrayContaining([
        { packageId: 'PKG1', estimatedDeliveryTimeInHours: 3.98 },
        { packageId: 'PKG2', estimatedDeliveryTimeInHours: 1.78 },
        { packageId: 'PKG3', estimatedDeliveryTimeInHours: 1.42 },
        { packageId: 'PKG4', estimatedDeliveryTimeInHours: 0.85 },
        { packageId: 'PKG5', estimatedDeliveryTimeInHours: 4.19 },
      ]),
    );
  });

  it('should schedule a single package correctly', () => {
    const packages: Package[] = [
      { id: 'PKG1', weightInKg: 50, distanceInKm: 70, offerCode: 'NA' },
    ];

    const result = deliveryScheduler.scheduleDeliveries(packages, 1, 70, 200);

    expect(result).toEqual([
      { packageId: 'PKG1', estimatedDeliveryTimeInHours: 1 },
    ]);
  });

  it('should truncate delivery time to two decimal places', () => {
    const packages: Package[] = [
      { id: 'PKG1', weightInKg: 50, distanceInKm: 101, offerCode: 'NA' },
    ];

    const result = deliveryScheduler.scheduleDeliveries(packages, 1, 70, 200);

    expect(result).toEqual([
      { packageId: 'PKG1', estimatedDeliveryTimeInHours: 1.44 },
    ]);
  });
});