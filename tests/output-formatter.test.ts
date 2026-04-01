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
});