import { Package } from '../models/package';
import { PackageDeliveryResult } from '../models/package-delivery-result';
import { ShipmentCandidate } from '../models/shipment-candidate';
import { Vehicle } from '../models/vehicle';
import { ShipmentSelector } from './shipment-selector';

export class DeliveryScheduler {
    constructor(private readonly shipmentSelector: ShipmentSelector) { }

    scheduleDeliveries(
        packages: Package[],
        numberOfVehicles: number,
        maxSpeedInKmPerHour: number,
        maxCarriableWeightInKg: number,
    ): PackageDeliveryResult[] {
        const remainingPackages = [...packages];
        const vehicles = this.createVehicles(
            numberOfVehicles,
            maxSpeedInKmPerHour,
            maxCarriableWeightInKg,
        );

        const results: PackageDeliveryResult[] = [];

        while (remainingPackages.length > 0) {
            const currentTime = this.getEarliestAvailableTime(vehicles);
            const availableVehicles = vehicles.filter(
                (vehicle) => vehicle.availableAtInHours === currentTime,
            );

            const shipments = this.selectBestShipmentBatch(
                remainingPackages,
                availableVehicles.length,
                maxCarriableWeightInKg,
            );

            if (shipments.length === 0) {
                throw new Error('No valid shipment could be created for remaining packages');
            }

            shipments.forEach((shipment, index) => {
                const vehicle = availableVehicles[index];

                for (const pkg of shipment.packages) {
                    const packageDeliveryTime = this.truncateToTwoDecimals(
                        pkg.distanceInKm / vehicle.maxSpeedInKmPerHour,
                    );

                    const estimatedDeliveryTimeInHours = this.truncateToTwoDecimals(
                        currentTime + packageDeliveryTime,
                    );

                    results.push({
                        packageId: pkg.id,
                        estimatedDeliveryTimeInHours,
                    });
                }

                const oneWayShipmentTime = this.truncateToTwoDecimals(
                    shipment.maxDistanceInKm / vehicle.maxSpeedInKmPerHour,
                );

                const roundTripTime = this.truncateToTwoDecimals(oneWayShipmentTime * 2);

                vehicle.availableAtInHours = this.truncateToTwoDecimals(
                    currentTime + roundTripTime,
                );

                this.removeShippedPackages(remainingPackages, shipment.packages);
            });
        }

        return results;
    }

    private createVehicles(
        numberOfVehicles: number,
        maxSpeedInKmPerHour: number,
        maxCarriableWeightInKg: number,
    ): Vehicle[] {
        return Array.from({ length: numberOfVehicles }, (_, index) => ({
            id: `VEHICLE_${index + 1}`,
            maxSpeedInKmPerHour,
            maxCarriableWeightInKg,
            availableAtInHours: 0,
        }));
    }

    private getEarliestAvailableTime(vehicles: Vehicle[]): number {
        return Math.min(...vehicles.map((vehicle) => vehicle.availableAtInHours));
    }

    private selectBestShipmentBatch(
        packages: Package[],
        vehicleCount: number,
        maxCarriableWeightInKg: number,
    ): ShipmentCandidate[] {
        const validShipments = this.generateValidShipments(packages, maxCarriableWeightInKg);

        let bestBatch: ShipmentCandidate[] = [];

        const backtrack = (
            startIndex: number,
            currentBatch: ShipmentCandidate[],
            usedPackageIds: Set<string>,
        ): void => {
            if (currentBatch.length > 0 && this.isBetterBatch(currentBatch, bestBatch)) {
                bestBatch = [...currentBatch];
            }

            if (currentBatch.length === vehicleCount) {
                return;
            }

            for (let index = startIndex; index < validShipments.length; index += 1) {
                const shipment = validShipments[index];
                const shipmentPackageIds = shipment.packages.map((pkg) => pkg.id);

                if (shipmentPackageIds.some((id) => usedPackageIds.has(id))) {
                    continue;
                }

                shipmentPackageIds.forEach((id) => usedPackageIds.add(id));
                currentBatch.push(shipment);

                backtrack(index + 1, currentBatch, usedPackageIds);

                currentBatch.pop();
                shipmentPackageIds.forEach((id) => usedPackageIds.delete(id));
            }
        };

        backtrack(0, [], new Set());

        return bestBatch.sort((a, b) => a.maxDistanceInKm - b.maxDistanceInKm);
    }

    private isBetterBatch(
        candidateBatch: ShipmentCandidate[],
        currentBestBatch: ShipmentCandidate[],
    ): boolean {
        const candidatePackageCount = candidateBatch.reduce(
            (sum, shipment) => sum + shipment.packages.length,
            0,
        );
        const currentBestPackageCount = currentBestBatch.reduce(
            (sum, shipment) => sum + shipment.packages.length,
            0,
        );

        if (candidatePackageCount !== currentBestPackageCount) {
            return candidatePackageCount > currentBestPackageCount;
        }

        const candidateTotalWeight = candidateBatch.reduce(
            (sum, shipment) => sum + shipment.totalWeightInKg,
            0,
        );
        const currentBestTotalWeight = currentBestBatch.reduce(
            (sum, shipment) => sum + shipment.totalWeightInKg,
            0,
        );

        if (candidateTotalWeight !== currentBestTotalWeight) {
            return candidateTotalWeight > currentBestTotalWeight;
        }

        const candidateDistances = [...candidateBatch]
            .map((shipment) => shipment.maxDistanceInKm)
            .sort((a, b) => a - b);

        const currentBestDistances = [...currentBestBatch]
            .map((shipment) => shipment.maxDistanceInKm)
            .sort((a, b) => a - b);

        const maxLength = Math.max(candidateDistances.length, currentBestDistances.length);

        for (let index = 0; index < maxLength; index += 1) {
            const candidateDistance = candidateDistances[index] ?? Infinity;
            const currentDistance = currentBestDistances[index] ?? Infinity;

            if (candidateDistance !== currentDistance) {
                return candidateDistance < currentDistance;
            }
        }

        return false;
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

    private removeShippedPackages(
        remainingPackages: Package[],
        shippedPackages: Package[],
    ): void {
        const shippedPackageIds = new Set(shippedPackages.map((pkg) => pkg.id));

        for (let index = remainingPackages.length - 1; index >= 0; index -= 1) {
            if (shippedPackageIds.has(remainingPackages[index].id)) {
                remainingPackages.splice(index, 1);
            }
        }
    }

    private truncateToTwoDecimals(value: number): number {
        return Math.trunc(value * 100 + 1e-7) / 100;
    }
}