import { InputParser } from '../src/cli/input-parser';

describe('InputParser', () => {
  let inputParser: InputParser;

  beforeEach(() => {
    inputParser = new InputParser();
  });

  it('should parse problem one input correctly', () => {
    const rawInput = `100 3
PKG1 5 5 OFR001
PKG2 15 5 OFR002
PKG3 10 100 OFR003`;

    const result = inputParser.parseProblemOneInput(rawInput);

    expect(result).toEqual({
      baseDeliveryCost: 100,
      numberOfPackages: 3,
      packages: [
        {
          id: 'PKG1',
          weightInKg: 5,
          distanceInKm: 5,
          offerCode: 'OFR001',
        },
        {
          id: 'PKG2',
          weightInKg: 15,
          distanceInKm: 5,
          offerCode: 'OFR002',
        },
        {
          id: 'PKG3',
          weightInKg: 10,
          distanceInKm: 100,
          offerCode: 'OFR003',
        },
      ],
    });
  });

  it('should throw when package count does not match package lines', () => {
    const rawInput = `100 2
PKG1 5 5 OFR001`;

    expect(() => inputParser.parseProblemOneInput(rawInput)).toThrow(
      'Invalid input: package count does not match number of package lines',
    );
  });

  it('should parse problem two input correctly', () => {
    const rawInput = `100 5
PKG1 50 30 OFR001
PKG2 75 125 OFR008
PKG3 175 100 OFR003
PKG4 110 60 OFR002
PKG5 155 95 NA
2 70 200`;

    const result = inputParser.parseProblemTwoInput(rawInput);

    expect(result).toEqual({
      baseDeliveryCost: 100,
      numberOfPackages: 5,
      packages: [
        { id: 'PKG1', weightInKg: 50, distanceInKm: 30, offerCode: 'OFR001' },
        { id: 'PKG2', weightInKg: 75, distanceInKm: 125, offerCode: 'OFR008' },
        { id: 'PKG3', weightInKg: 175, distanceInKm: 100, offerCode: 'OFR003' },
        { id: 'PKG4', weightInKg: 110, distanceInKm: 60, offerCode: 'OFR002' },
        { id: 'PKG5', weightInKg: 155, distanceInKm: 95, offerCode: 'NA' },
      ],
      numberOfVehicles: 2,
      maxSpeedInKmPerHour: 70,
      maxCarriableWeightInKg: 200,
    });
  });
});