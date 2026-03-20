# 📊 Code Coverage Reporter

> Parse coverage reports and post beautiful PR summary comments with pass/fail threshold checks.

[![CI](https://github.com/ollieb89/code-coverage-reporter/actions/workflows/ci.yml/badge.svg)](https://github.com/ollieb89/code-coverage-reporter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Features

- 📊 Parses **lcov**, **JSON summary**, and **Clover XML** coverage formats
- 💬 Posts a PR comment with coverage table (deduped — updates not spams)
- 🚦 Configurable pass/fail thresholds per metric
- 🟢🟡🟠🔴 Visual badge indicators
- 📋 GitHub Actions summary
- ⚡ Zero runtime deps (ncc bundled)

## Usage

```yaml
name: Test & Coverage

on: [pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm test -- --coverage   # or jest, pytest-cov, etc.
      - uses: ollieb89/code-coverage-reporter@v1
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          coverage-file: coverage/lcov.info
          threshold-lines: 80
          threshold-functions: 80
```

## Inputs

| Input | Description | Default |
|-------|-------------|---------|
| `token` | GitHub token | `${{ github.token }}` |
| `coverage-file` | Path to coverage file | `coverage/lcov.info` |
| `coverage-format` | `lcov`, `json-summary`, `clover`, `auto` | `auto` |
| `threshold-lines` | Min line coverage % | `80` |
| `threshold-functions` | Min function coverage % | `80` |
| `threshold-branches` | Min branch coverage % | `0` |
| `fail-below-threshold` | Fail workflow if below threshold | `true` |
| `post-comment` | Post PR comment | `true` |
| `comment-title` | PR comment title | `📊 Code Coverage Report` |

## Outputs

| Output | Description |
|--------|-------------|
| `lines-pct` | Line coverage % |
| `functions-pct` | Function coverage % |
| `branches-pct` | Branch coverage % |
| `passed` | `true` if all thresholds passed |

## Supported Formats

| Format | File | Tool |
|--------|------|------|
| `lcov` | `lcov.info` | Jest, nyc, lcov |
| `json-summary` | `coverage-summary.json` | Jest (`--coverageReporters=json-summary`) |
| `clover` | `clover.xml` | PHPUnit, Clover |

## License

MIT © [ollieb89](https://github.com/ollieb89)
