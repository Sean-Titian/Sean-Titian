// Usage: node lab/verify.mjs <parent-of-project-checkouts> [--print]
// --print emits the projection for review instead of checking the HTML. Neither mode writes files.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const print = args.includes('--print');
const roots = args.filter(arg => arg !== '--print');
if (roots.length !== 1 || args.length !== 1 + Number(print) || roots[0].startsWith('--')) {
  throw new Error('Usage: node lab/verify.mjs <parent-of-project-checkouts> [--print]');
}

function report(project, file, digest) {
  const name = join(project, 'reports', file);
  // Allow Windows checkouts; all other bytes, including the final newline, are significant.
  const text = readFileSync(join(roots[0], name), 'utf8').replaceAll('\r\n', '\n');
  assert.equal(createHash('sha256').update(text).digest('hex'), digest, 'Report changed: ' + name);
  return JSON.parse(text);
}

const conversion = report(
  'conversion-intelligence', 'source-benchmark.json',
  'cd2d00dd0bece935464df1b8090e9b68c0374ca4dd25329f5b726bffedfda4fb',
);
const email = report(
  'lifecycle-email-experimentation', 'prospective-synthetic-sample-size-sensitivity.json',
  '4180d9913f50ac41bd982bcc5867a56aa9be243063b0008db2d1a5cdd8631540',
);
const review = report(
  'review-sentiment-reliability', 'synthetic-benchmark.json',
  'f6d19913b9bfbb833ff77eedf1f7e095759c4961399416992dca88fcc46cc428',
);

const benchmark = conversion.portfolio_benchmark;
const entry = [benchmark.acquisition_time, benchmark.retrospective_full_session].map(
  row => [row.average_precision_mean, ...row.average_precision_seed_range],
);

// Match by allocation and scenario rather than relying on row order or using the pilot.
const final = email.phases.find(row => row.phase_id === 'descriptive_final');
const scenarios = [
  'global_null',
  'configured_small_effects',
  'planning_reference',
  'strong_effect_safe_guardrails',
  'strong_effect_guardrails_at_margins',
];
const sizes = [1, 4, 16].map(multiplier => {
  const size = email.protocol.allocation.find(row => row.multiplier === multiplier);
  const run = final.benchmarks.find(
    row => row.config.units_per_arm_per_block === size.units_per_arm_per_block,
  );
  const results = scenarios.map(id => {
    const scenario = run.scenarios.find(row => row.scenario_id === id);
    const stats = scenario.operating_characteristics;
    const win = stats.candidate_superiority;
    return [win.rate, win.monte_carlo_ci_low, win.monte_carlo_ci_high, stats.policy_criteria_met.rate];
  });
  return [size.total_units, results];
});

// Only lift uses a simultaneous band across the three pre-specified review budgets.
const curve = review.conditional_uncertainty.result.capacity_curve;
const queue = [0.05, 0.10, 0.20].map(share => {
  const point = curve.points.find(row => row.budget_share === share).point_estimates;
  const band = curve.familywise_lift_band.points.find(row => row.budget_share === share);
  assert.equal(point.lift_at_budget, band.estimate);
  return [share, point.budget_count, point.lift_at_budget, band.lower, band.upper,
    point.precision_at_budget, point.recall_at_budget];
});

const expected = {
  entry,
  rate: conversion.source_data.positive_rate,
  shuffle: benchmark.permuted_label_control.average_precision,
  sizes,
  queue,
};
assert.ok(Object.values(expected).flat(Infinity).every(Number.isFinite), 'Missing metric');

if (print) {
  console.log(JSON.stringify(expected));
} else {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const blocks = [...html.matchAll(/<script id="evidence" type="application\/json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1, 'Expected one inline evidence block in lab/index.html');
  assert.deepEqual(JSON.parse(blocks[0][1]), expected);
  console.log('Verified three report digests and all embedded evidence values.');
}
