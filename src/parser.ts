export interface CoverageSummary {
  lines: number;
  functions: number;
  branches: number;
  statements: number;
}

export interface RawCoverage {
  total: {
    lines: { pct: number };
    functions: { pct: number };
    branches: { pct: number };
    statements: { pct: number };
  };
}

export function parseCoverage(raw: RawCoverage): CoverageSummary {
  return {
    lines: raw.total.lines.pct,
    functions: raw.total.functions.pct,
    branches: raw.total.branches.pct,
    statements: raw.total.statements.pct,
  };
}

export function checkThreshold(summary: CoverageSummary, threshold: number): boolean {
  return (
    summary.lines >= threshold &&
    summary.functions >= threshold &&
    summary.branches >= threshold &&
    summary.statements >= threshold
  );
}
