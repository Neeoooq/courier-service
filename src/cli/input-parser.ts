import { Package } from '../domain/models/package';

export interface ParsedProblemOneInput {
  baseDeliveryCost: number;
  numberOfPackages: number;
  packages: Package[];
}

export interface ParsedProblemTwoInput extends ParsedProblemOneInput {
  numberOfVehicles: number;
  maxSpeedInKmPerHour: number;
  maxCarriableWeightInKg: number;
}

export class InputParser {
  parseProblemOneInput(rawInput: string): ParsedProblemOneInput {
    const lines = this.getNormalizedLines(rawInput);

    if (lines.length < 2) {
      throw new Error('Invalid input: insufficient lines');
    }

    const { baseDeliveryCost, numberOfPackages } = this.parseHeaderLine(lines[0]);
    const packageLines = lines.slice(1);

    if (packageLines.length !== numberOfPackages) {
      throw new Error('Invalid input: package count does not match number of package lines');
    }

    const packages = packageLines.map((line) => this.parsePackageLine(line));

    return {
      baseDeliveryCost,
      numberOfPackages,
      packages,
    };
  }

  parseProblemTwoInput(rawInput: string): ParsedProblemTwoInput {
    const lines = this.getNormalizedLines(rawInput);

    if (lines.length < 3) {
      throw new Error('Invalid input: insufficient lines for problem two');
    }

    const { baseDeliveryCost, numberOfPackages } = this.parseHeaderLine(lines[0]);
    const packageLines = lines.slice(1, numberOfPackages + 1);
    const vehicleLine = lines[numberOfPackages + 1];

    if (packageLines.length !== numberOfPackages || !vehicleLine) {
      throw new Error('Invalid input: missing package lines or vehicle line');
    }

    const packages = packageLines.map((line) => this.parsePackageLine(line));

    const [vehicleCountText, maxSpeedText, maxWeightText] = vehicleLine.split(/\s+/);

    const numberOfVehicles = Number(vehicleCountText);
    const maxSpeedInKmPerHour = Number(maxSpeedText);
    const maxCarriableWeightInKg = Number(maxWeightText);

    if (
      Number.isNaN(numberOfVehicles) ||
      Number.isNaN(maxSpeedInKmPerHour) ||
      Number.isNaN(maxCarriableWeightInKg)
    ) {
      throw new Error('Invalid input: vehicle details must be numeric');
    }

    return {
      baseDeliveryCost,
      numberOfPackages,
      packages,
      numberOfVehicles,
      maxSpeedInKmPerHour,
      maxCarriableWeightInKg,
    };
  }

  private getNormalizedLines(rawInput: string): string[] {
    return rawInput
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
  }

  private parseHeaderLine(headerLine: string): {
    baseDeliveryCost: number;
    numberOfPackages: number;
  } {
    const [baseDeliveryCostText, numberOfPackagesText] = headerLine.split(/\s+/);

    const baseDeliveryCost = Number(baseDeliveryCostText);
    const numberOfPackages = Number(numberOfPackagesText);

    if (Number.isNaN(baseDeliveryCost) || Number.isNaN(numberOfPackages)) {
      throw new Error('Invalid input: base delivery cost or package count is not a number');
    }

    return {
      baseDeliveryCost,
      numberOfPackages,
    };
  }

  private parsePackageLine(line: string): Package {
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
  }
}