# Decision lab

[**Download the single HTML file**](https://github.com/Sean-Titian/Sean-Titian/raw/refs/heads/main/lab/index.html)
and open it in a browser with JavaScript enabled. If your browser displays source,
save the file as `index.html`. No installation, sign-in, data upload or server is needed.
The experiment settings select **existing report entries**, not live model runs or interpolated forecasts.

![Review case: the 10% queue's adjusted lift band crosses the random baseline](preview.png)

## Three ways to challenge a decision

1. **Conversion · historical aggregates.** Switch between entry and session end.
   The page count explains why a strong offline model cannot score at entry.
   Five-split ranges are not confidence intervals. No user or time split is claimed.
2. **Email · synthetic only.** Change the assumed funding effect and sample size.
   Compare the funding test alone with the full decision rule. Each setting uses the
   descriptive final phase of the fixed size study, not the earlier single experiment.
   Its 99% Monte Carlo interval describes simulation error for the funding test rate.
   The simulation varies the pre-period negative control and assumes other data checks pass.
   [Study design, pilot failures and limitations](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/bb2b0fec08de5ecf69f4ad84e271708e0ffed36a/docs/sample-size-sensitivity.md).
3. **Reviews · synthetic only.** Switch among three pre-specified queue shares.
   A single scoring rule and fingerprint split stay fixed. Bands cover lift across
   budgets, not precision, recall, retraining, or future changes. A rating is not
   an independently verified service issue.

## Verify the snapshot

The page embeds only selected aggregate values. Each source link points to an immutable
commit. For an offline cross-check, place the following project checkouts side by side
under one directory, using the indicated revisions:

| Project | Report snapshot |
| --- | --- |
| conversion-intelligence | [Historical comparison](https://github.com/Sean-Titian/conversion-intelligence/blob/13b405d5687297d20b41c1f7e2db50fc193b8801/reports/source-benchmark.json) |
| lifecycle-email-experimentation | [Sample-size study](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/bb2b0fec08de5ecf69f4ad84e271708e0ffed36a/reports/prospective-synthetic-sample-size-sensitivity.json) |
| review-sentiment-reliability | [Fixed review budgets](https://github.com/Sean-Titian/review-sentiment-reliability/blob/5ee05626391b47484fd5fb549c4075786448b4a5/reports/synthetic-benchmark.json) |

From this profile repository with Node.js 20 or later, run
`node lab/verify.mjs <parent-of-project-checkouts>`. The verifier checks the three
report digests (normalizing Windows line endings) and compares all embedded values
with the source fields. Append `--print` to inspect the expected JSON instead.
It never reads original customer data or contacts a remote service.
