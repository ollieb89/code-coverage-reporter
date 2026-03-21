"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const core = __importStar(require("@actions/core"));
const github = __importStar(require("@actions/github"));
const fs = __importStar(require("fs"));
const parser_1 = require("./parser");
const comment_1 = require("./comment");
async function run() {
    try {
        const token = core.getInput('token', { required: true });
        const summaryPath = core.getInput('coverage-summary-path') || 'coverage/coverage-summary.json';
        const threshold = parseInt(core.getInput('threshold') || '80', 10);
        const prNumber = parseInt(core.getInput('pr-number', { required: true }), 10);
        if (!fs.existsSync(summaryPath)) {
            core.setFailed(`Coverage summary not found: ${summaryPath}`);
            return;
        }
        const raw = JSON.parse(fs.readFileSync(summaryPath, 'utf-8'));
        const summary = (0, parser_1.parseCoverage)(raw);
        const passing = (0, parser_1.checkThreshold)(summary, threshold);
        const body = (0, comment_1.renderComment)(summary, threshold);
        core.info(body);
        core.setOutput('status', passing ? 'ok' : 'warning');
        const octokit = github.getOctokit(token);
        const { owner, repo } = github.context.repo;
        const marker = (0, comment_1.extractMarker)();
        // Find existing comment to upsert
        const comments = await octokit.rest.issues.listComments({ owner, repo, issue_number: prNumber });
        const existing = comments.data.find(c => c.body?.includes(marker));
        if (existing) {
            await octokit.rest.issues.updateComment({ owner, repo, comment_id: existing.id, body });
            core.info('Updated existing coverage comment');
        }
        else {
            await octokit.rest.issues.createComment({ owner, repo, issue_number: prNumber, body });
            core.info('Created coverage comment');
        }
    }
    catch (error) {
        core.setFailed(error.message);
    }
}
run();
