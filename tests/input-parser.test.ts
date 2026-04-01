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
});