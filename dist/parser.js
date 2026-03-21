"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseCoverage = parseCoverage;
exports.checkThreshold = checkThreshold;
function parseCoverage(raw) {
    return {
        lines: raw.total.lines.pct,
        functions: raw.total.functions.pct,
        branches: raw.total.branches.pct,
        statements: raw.total.statements.pct,
    };
}
function checkThreshold(summary, threshold) {
    return (summary.lines >= threshold &&
        summary.functions >= threshold &&
        summary.branches >= threshold &&
        summary.statements >= threshold);
}
