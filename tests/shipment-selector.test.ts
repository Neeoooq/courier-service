import { ShipmentSelector } from '../src/domain/services/shipment-selector';
import { Package } from '../src/domain/models/package';

describe('ShipmentSelector', () => {
  let shipmentSelector: ShipmentSelector;

  beforeEach(() => {
    shipmentSelector = new ShipmentSelector();
  });

  it('should select the shipment with the maximum number of packages', () => {
    const packages: Package[] = [
      { id: 'PKG1', weightInKg: 50, distanceInKm: 30, offerCode: 'OFR001' },
      { id: 'PKG2', weightInKg: 75, distanceInKm: 125, offerCode: 'OFR008' },
      { id: 'PKG3', weightInKg: 175, distanceInKm: 100, offerCode: 'OFR003' },
    ];

    const result = shipmentSelector.selectBestShipment(packages, 200);

    expect(result?.packages.map((pkg) => pkg.id)).toEqual(['PKG1', 'PKG2']);
    expect(result?.totalWeightInKg).toBe(125);
  });

  it('should prefer heavier shipment when package count is tied', () => {
    const packages: Package[] = [
      { id: 'PKG1', weightInKg: 50, distanceInKm: 30, offerCode: 'OFR001' },
      { id: 'PKG4', weightInKg: 110, distanceInKm: 60, offerCode: 'OFR002' },
      { id: 'PKG5', weightInKg: 155, distanceInKm: 95, offerCode: 'NA' },
    ];

    const result = shipmentSelector.selectBestShipment(packages, 200);

    expect(result?.packages.map((pkg) => pkg.id)).toEqual(['PKG1', 'PKG4']);
    expect(result?.totalWeightInKg).toBe(160);
  });

  it('should prefer shipment that can be delivered first when count and weight are tied', () => {
    const packages: Package[] = [
      { id: 'PKG1', weightInKg: 100, distanceInKm: 50, offerCode: 'NA' },
      { id: 'PKG2', weightInKg: 100, distanceInKm: 40, offerCode: 'NA' },
      { id: 'PKG3', weightInKg: 100, distanceInKm: 30, offerCode: 'NA' },
      { id: 'PKG4', weightInKg: 100, distanceInKm: 20, offerCode: 'NA' },
    ];

    const result = shipmentSelector.selectBestShipment(packages, 200);

    expect(result?.packages.map((pkg) => pkg.id)).toEqual(['PKG3', 'PKG4']);
    expect(result?.maxDistanceInKm).toBe(30);
  });

  it('should return null when no packages are available', () => {
    const result = shipmentSelector.selectBestShipment([], 200);

    expect(result).toBeNull();
  });
});