import { Package } from '../domain/models/package';

export interface ParsedProblemOneInput {
  baseDeliveryCost: number;
  numberOfPackages: number;
  packages: Package[];
}

export class InputParser {
  parseProblemOneInput(rawInput: string): ParsedProblemOneInput {
    const lines = rawInput
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (lines.length < 2) {
      throw new Error('Invalid input: insufficient lines');
    }

    const [baseDeliveryCostText, numberOfPackagesText] = lines[0].split(/\s+/);

    const baseDeliveryCost = Number(baseDeliveryCostText);
    const numberOfPackages = Number(numberOfPackagesText);

    if (Number.isNaN(baseDeliveryCost) || Number.isNaN(numberOfPackages)) {
      throw new Error('Invalid input: base delivery cost or package count is not a number');
    }

    const packageLines = lines.slice(1);

    if (packageLines.length !== numberOfPackages) {
      throw new Error('Invalid input: package count does not match number of package lines');
    }

    const packages = packageLines.map((line) => {
      const [id, weightText, distanceText, offerCode] = line.split(/\s+/);

      const weightInKg = Number(weightText);
      const distanceInKm = Number(distanceText);

      if (!id || !offerCode || Number.isNaN(weightInKg) || Number.isNaN(distanceInKm)) {
        throw new Error(`Invalid package line: ${line}`);
      }

      return {
        id,
        weightInKg,
        distanceInKm,
        offerCode,
      };
    });

    return {
      baseDeliveryCost,
      numberOfPackages,
      packages,
    };
  }
}