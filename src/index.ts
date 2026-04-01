import { readFileSync } from 'fs';
import { InputParser } from './cli/input-parser';
import { OutputFormatter } from './cli/output-formatter';
import { CostCalculator } from './domain/services/cost-calculator';
import { OfferService } from './domain/services/offer-service';
import { PackagePricingService } from './domain/services/package-pricing-service';

function main(): void {
  const rawInput = readFileSync(0, 'utf-8');

  const inputParser = new InputParser();
  const outputFormatter = new OutputFormatter();
  const packagePricingService = new PackagePricingService(
    new CostCalculator(),
    new OfferService(),
  );

  const parsedInput = inputParser.parseProblemOneInput(rawInput);
  const results = packagePricingService.calculatePackageCosts(
    parsedInput.baseDeliveryCost,
    parsedInput.packages,
  );

  const output = outputFormatter.formatProblemOneOutput(results);
  console.log(output);
}

main();