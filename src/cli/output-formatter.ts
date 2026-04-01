import { PackageCostResult } from '../domain/models/package-cost-result';

export class OutputFormatter {
  formatProblemOneOutput(results: PackageCostResult[]): string {
    return results
      .map((result) => `${result.packageId} ${result.discount} ${result.totalCost}`)
      .join('\n');
  }
}