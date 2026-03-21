import * as core from '@actions/core';
import * as github from '@actions/github';
import * as fs from 'fs';
import { parseCoverage, checkThreshold, RawCoverage } from './parser';
import { renderComment, extractMarker } from './comment';

async function run(): Promise<void> {
  try {
    const token = core.getInput('token', { required: true });
    const summaryPath = core.getInput('coverage-summary-path') || 'coverage/coverage-summary.json';
    const threshold = parseInt(core.getInput('threshold') || '80', 10);
    const prNumber = parseInt(core.getInput('pr-number', { required: true }), 10);

    if (!fs.existsSync(summaryPath)) {
      core.setFailed(`Coverage summary not found: ${summaryPath}`);
      return;
    }

    const raw: RawCoverage = JSON.parse(fs.readFileSync(summaryPath, 'utf-8'));
    const summary = parseCoverage(raw);
    const passing = checkThreshold(summary, threshold);
    const body = renderComment(summary, threshold);

    core.info(body);
    core.setOutput('status', passing ? 'ok' : 'warning');

    const octokit = github.getOctokit(token);
    const { owner, repo } = github.context.repo;
    const marker = extractMarker();

    // Find existing comment to upsert
    const comments = await octokit.rest.issues.listComments({ owner, repo, issue_number: prNumber });
    const existing = comments.data.find(c => c.body?.includes(marker));

    if (existing) {
      await octokit.rest.issues.updateComment({ owner, repo, comment_id: existing.id, body });
      core.info('Updated existing coverage comment');
    } else {
      await octokit.rest.issues.createComment({ owner, repo, issue_number: prNumber, body });
      core.info('Created coverage comment');
    }
  } catch (error) {
    core.setFailed((error as Error).message);
  }
}

run();
