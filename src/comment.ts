import { CoverageSummary, checkThreshold } from './parser';

const MARKER = '<!-- code-coverage-reporter -->';

export function renderComment(summary: CoverageSummary, threshold: number): string {
  const status = checkThreshold(summary, threshold);
  const icon = status ? '✅' : '⚠️';
  const badge = status ? 'passing' : 'below threshold';

  return [
    MARKER,
    `## ${icon} Code Coverage — ${badge}`,
    '',
    '| Metric | Coverage | Status |',
    '|--------|----------|--------|',
    `| Lines | ${summary.lines.toFixed(1)}% | ${summary.lines >= threshold ? '✅' : '⚠️'} |`,
    `| Functions | ${summary.functions.toFixed(1)}% | ${summary.functions >= threshold ? '✅' : '⚠️'} |`,
    `| Branches | ${summary.branches.toFixed(1)}% | ${summary.branches >= threshold ? '✅' : '⚠️'} |`,
    `| Statements | ${summary.statements.toFixed(1)}% | ${summary.statements >= threshold ? '✅' : '⚠️'} |`,
    '',
    `> Threshold: ${threshold}%`,
  ].join('\n');
}

export function extractMarker(): string {
  return MARKER;
}
