import { readFileSync } from 'fs';
import { InputParser } from './cli/input-parser';
import { OutputFormatter } from './cli/output-formatter';
import { CostCalculator } from './domain/services/cost-calculator';
import { OfferService } from './domain/services/offer-service';
import { PackagePricingService } from './domain/services/package-pricing-service';
import { ShipmentSelector } from './domain/services/shipment-selector';
import { DeliveryScheduler } from './domain/services/delivery-scheduler';
import { DeliveryEstimationService } from './domain/services/delivery-estimation-service';

function main(): void {
  const rawInput = readFileSync(0, 'utf-8');
  const inputParser = new InputParser();
  const outputFormatter = new OutputFormatter();

  const packagePricingService = new PackagePricingService(
    new CostCalculator(),
    new OfferService(),
  );

  const normalizedLines = rawInput
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const firstLine = normalizedLines[0];
  const [, packageCountText] = firstLine.split(/\s+/);
  const packageCount = Number(packageCountText);

  const isProblemTwoInput = normalizedLines.length === packageCount + 2;

  if (isProblemTwoInput) {
    const parsedInput = inputParser.parseProblemTwoInput(rawInput);

    const deliveryEstimationService = new DeliveryEstimationService(
      packagePricingService,
      new DeliveryScheduler(new ShipmentSelector()),
    );

    const results = deliveryEstimationService.estimateDeliveries(
      parsedInput.baseDeliveryCost,
      parsedInput.packages,
      parsedInput.numberOfVehicles,
      parsedInput.maxSpeedInKmPerHour,
      parsedInput.maxCarriableWeightInKg,
    );

    console.log(outputFormatter.formatProblemTwoOutput(results));
    return;
  }

  const parsedInput = inputParser.parseProblemOneInput(rawInput);
  const results = packagePricingService.calculatePackageCosts(
    parsedInput.baseDeliveryCost,
    parsedInput.packages,
  );

  console.log(outputFormatter.formatProblemOneOutput(results));
}

main();