import { Package } from '../models/package';
import { ShipmentCandidate } from '../models/shipment-candidate';

export class ShipmentSelector {
  selectBestShipment(
    packages: Package[],
    maxCarriableWeightInKg: number,
  ): ShipmentCandidate | null {
    const candidates = this.generateValidShipments(packages, maxCarriableWeightInKg);

    if (candidates.length === 0) {
      return null;
    }

    candidates.sort((a, b) => {
      if (b.packages.length !== a.packages.length) {
        return b.packages.length - a.packages.length;
      }

      if (b.totalWeightInKg !== a.totalWeightInKg) {
        return b.totalWeightInKg - a.totalWeightInKg;
      }

      return a.maxDistanceInKm - b.maxDistanceInKm;
    });

    return candidates[0];
  }

  private generateValidShipments(
    packages: Package[],
    maxCarriableWeightInKg: number,
  ): ShipmentCandidate[] {
    const results: ShipmentCandidate[] = [];
    const totalCombinations = 1 << packages.length;

    for (let mask = 1; mask < totalCombinations; mask += 1) {
      const selectedPackages: Package[] = [];

      for (let index = 0; index < packages.length; index += 1) {
        if ((mask & (1 << index)) !== 0) {
          selectedPackages.push(packages[index]);
        }
      }

      const totalWeightInKg = selectedPackages.reduce(
        (sum, pkg) => sum + pkg.weightInKg,
        0,
      );

      if (totalWeightInKg > maxCarriableWeightInKg) {
        continue;
      }

      const maxDistanceInKm = Math.max(
        ...selectedPackages.map((pkg) => pkg.distanceInKm),
      );

      results.push({
        packages: selectedPackages,
        totalWeightInKg,
        maxDistanceInKm,
      });
    }

    return results;
  }
}