import { parseCoverage, checkThreshold, RawCoverage } from '../src/parser';
import { renderComment } from '../src/comment';

const mockRaw: RawCoverage = {
  total: {
    lines: { pct: 92.5 },
    functions: { pct: 88.0 },
    branches: { pct: 75.0 },
    statements: { pct: 91.0 },
  }
};

describe('parseCoverage', () => {
  test('extracts line/function/branch/statement pct', () => {
    const summary = parseCoverage(mockRaw);
    expect(summary.lines).toBe(92.5);
    expect(summary.functions).toBe(88.0);
    expect(summary.branches).toBe(75.0);
    expect(summary.statements).toBe(91.0);
  });
});

describe('checkThreshold', () => {
  test('passes when all metrics meet threshold', () => {
    const summary = parseCoverage(mockRaw);
    expect(checkThreshold(summary, 70)).toBe(true);
  });

  test('fails when any metric is below threshold', () => {
    const summary = parseCoverage(mockRaw);
    expect(checkThreshold(summary, 80)).toBe(false); // branches = 75
  });
});

describe('renderComment', () => {
  test('renders markdown table with correct values', () => {
    const summary = parseCoverage(mockRaw);
    const comment = renderComment(summary, 80);
    expect(comment).toContain('| Lines | 92.5%');
    expect(comment).toContain('| Branches | 75.0%');
    expect(comment).toContain('<!-- code-coverage-reporter -->');
  });

  test('shows warning when threshold breached', () => {
    const summary = parseCoverage(mockRaw);
    const comment = renderComment(summary, 80);
    expect(comment).toContain('⚠️');
    expect(comment).toContain('below threshold');
  });
});
