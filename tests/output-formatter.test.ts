import { OutputFormatter } from '../src/cli/output-formatter';

describe('OutputFormatter', () => {
  let outputFormatter: OutputFormatter;

  beforeEach(() => {
    outputFormatter = new OutputFormatter();
  });

  it('should format problem one output correctly', () => {
    const result = outputFormatter.formatProblemOneOutput([
      {
        packageId: 'PKG1',
        discount: 0,
        totalCost: 175,
      },
      {
        packageId: 'PKG3',
        discount: 35,
        totalCost: 665,
      },
    ]);

    expect(result).toBe(`PKG1 0 175\nPKG3 35 665`);
  });

  it('should format problem two output correctly', () => {
    const result = outputFormatter.formatProblemTwoOutput([
      {
        packageId: 'PKG1',
        discount: 0,
        totalCost: 750,
        estimatedDeliveryTimeInHours: 3.98,
      },
      {
        packageId: 'PKG2',
        discount: 0,
        totalCost: 1475,
        estimatedDeliveryTimeInHours: 1.78,
      },
    ]);

    expect(result).toBe(`PKG1 0 750 3.98\nPKG2 0 1475 1.78`);
  });
});