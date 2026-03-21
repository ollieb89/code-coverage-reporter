"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderComment = renderComment;
exports.extractMarker = extractMarker;
const parser_1 = require("./parser");
const MARKER = '<!-- code-coverage-reporter -->';
function renderComment(summary, threshold) {
    const status = (0, parser_1.checkThreshold)(summary, threshold);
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
function extractMarker() {
    return MARKER;
}
