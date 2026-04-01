# Courier Service

A command line application built for the Everest Engineering coding challenge. It solves both parts of the courier service problem:

1. **Delivery Cost Estimation with Offers**
2. **Delivery Time Estimation**

The application reads input from **stdin** and prints the required output format to the console.

## Tech Stack

- Node.js
- TypeScript
- Jest

## Project Structure

```text
src/
  cli/
    input-parser.ts
    output-formatter.ts
  domain/
    data/
      offers.ts
    models/
      offer.ts
      package.ts
      package-cost-result.ts
      package-delivery-pricing-result.ts
      package-delivery-result.ts
      shipment-candidate.ts
      shipment.ts
      vehicle.ts
    services/
      cost-calculator.ts
      delivery-estimation-service.ts
      delivery-scheduler.ts
      offer-service.ts
      package-pricing-service.ts
      shipment-selector.ts
  index.ts

tests/
  cost-calculator.test.ts
  delivery-estimation-service.test.ts
  delivery-scheduler.test.ts
  input-parser.test.ts
  offer-service.test.ts
  output-formatter.test.ts
  package-pricing-service.test.ts
  shipment-selector.test.ts
```

## Setup

Install dependencies:

```bash
npm install
```

## Available Scripts

Run in development mode:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run the compiled version:

```bash
npm start
```

Run tests:

```bash
npm test
```

## How to Run

The app reads from standard input.

### Problem 1: Delivery Cost Estimation

Example input:

```text
100 3
PKG1 5 5 OFR001
PKG2 15 5 OFR002
PKG3 10 100 OFR003
```

Example command:

```bash
printf "100 3\nPKG1 5 5 OFR001\nPKG2 15 5 OFR002\nPKG3 10 100 OFR003\n" | npm run dev
```

Expected output:

```text
PKG1 0 175
PKG2 0 275
PKG3 35 665
```

### Problem 2: Delivery Time Estimation

Example input:

```text
100 5
PKG1 50 30 OFR001
PKG2 75 125 OFR008
PKG3 175 100 OFR003
PKG4 110 60 OFR002
PKG5 155 95 NA
2 70 200
```

Example command:

```bash
printf "100 5\nPKG1 50 30 OFR001\nPKG2 75 125 OFR008\nPKG3 175 100 OFR003\nPKG4 110 60 OFR002\nPKG5 155 95 NA\n2 70 200\n" | npm run dev
```

Expected output:

```text
PKG1 0 750 3.98
PKG2 0 1475 1.78
PKG3 0 2350 1.42
PKG4 105 1395 0.85
PKG5 0 2125 4.19
```

## Design Overview

The solution is separated into small focused components:

- **InputParser**
  - parses stdin input into structured objects
- **OutputFormatter**
  - formats the output for Problem 1 and Problem 2
- **CostCalculator**
  - calculates base delivery cost
- **OfferService**
  - handles offer lookup, applicability, and discount calculation
- **PackagePricingService**
  - combines base cost and discount logic for package pricing
- **ShipmentSelector**
  - selects the best shipment based on challenge rules
- **DeliveryScheduler**
  - assigns shipments to vehicles and computes delivery times
- **DeliveryEstimationService**
  - combines pricing and delivery-time results for Problem 2

This design keeps business logic separate from CLI/input-output code, making the application easier to test and extend.

## Assumptions

- Input is provided in the format described in the challenge brief.
- Only one offer code can be applied per package.
- Invalid or inapplicable offer codes result in zero discount.
- All vehicles have the same speed and max carriable weight for a given run.
- Vehicles return to the source after completing a shipment.
- Delivery time output is truncated to 2 decimal places to match the sample behavior.
- For Problem 2, output is returned in the original package input order.

## Tradeoffs

- Shipment generation uses a brute-force combination approach. This keeps the logic simple, readable, and aligned with the challenge requirements, but it would not scale efficiently for very large package counts.
- The implementation prioritizes correctness, readability, testability, and matching the challenge samples over heavy optimization.
- The scheduling logic was implemented to match the provided sample output closely, including truncation behavior.

## Testing

Automated tests cover:

- base delivery cost calculation
- offer applicability and discount calculation
- package pricing
- input parsing
- output formatting
- shipment selection
- delivery scheduling
- combined delivery estimation flow

Run tests with:

```bash
npm test
```

## What I Would Do Next With More Time

- add stronger input validation for negative and invalid numeric values
- improve error messages for malformed input
- separate build tsconfig and test tsconfig for cleaner compilation output
- add more boundary and edge-case tests
- optimize shipment selection for larger inputs
- support explicit CLI flags or modes instead of detecting problem type from input length

## AI Assistance Disclosure

Tool used:
- ChatGPT

Nature of assistance:
- helped with solution structuring
- discussed design approach and separation of responsibilities
- reviewed logic and debugging
- helped improve test coverage and edge-case handling

All code was reviewed, understood, tested, and validated before submission.
