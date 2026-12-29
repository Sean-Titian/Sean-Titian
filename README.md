<p align="center">
  <img src="./assets/profile-header.svg" alt="Zishen (Sean) Tian — build carefully, ship clearly" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/Sean-Titian?tab=repositories">Projects</a>
  ·
  <a href="https://github.com/Sean-Titian?tab=stars">Learning shelf</a>
  ·
  <a href="https://www.linkedin.com/in/zishen-tian-a14318320/">LinkedIn</a>
</p>

## Hello, I'm Sean (Zishen) Tian.

I am building toward **Applied / Product Data Science with strong ML Engineering skills**.
My projects ask who to prioritize, what to test, and when the evidence is not enough to ship.

I am pursuing an M.S. in Spatial Economics and Data Analysis at the University of Southern
California (expected 2027), bringing an econometrics lens to product experimentation and applied
machine learning.

### Selected work

These are educational case studies, not client engagements. Private teaching material and
restricted raw data stay out of the repositories; synthetic evidence is labelled explicitly.

<!-- PROFILE:PROJECTS:START -->

#### [Conversion Intelligence](https://github.com/Sean-Titian/conversion-intelligence)

A decision-time audit of conversion scoring, with synthetic SQL/PySpark features, a fixed-capacity
review rule, and an experiment design that measures outcomes from assignment. The final-page model
is retrospective, not a deployment result. Missing user IDs and timestamps limit generalization;
the planner uses an assumed baseline. In the synthetic audit, focusing on high scores at the same
label cost narrows their worst-case precision interval but widens the one for overall prevalence.

[Results and limitations](https://github.com/Sean-Titian/conversion-intelligence#reality-audited-results)
· [Experiment handoff](https://github.com/Sean-Titian/conversion-intelligence/blob/main/docs/experiment-design.md)
· [Synthetic label audit](https://github.com/Sean-Titian/conversion-intelligence/blob/96acd2f2ab2fa1316dd5c77b89b6ec672a386bd9/docs/synthetic-label-audit.md)
· [Evaluation checks](https://github.com/Sean-Titian/conversion-intelligence/blob/13b405d5687297d20b41c1f7e2db50fc193b8801/docs/model-card.md#evaluation)

#### [Lifecycle Email Experimentation](https://github.com/Sean-Titian/lifecycle-email-experimentation)

A messaging case study separating limited retrospective evidence from an executable synthetic
experiment rehearsal: fixed-window ITT, multiplicity-aware inference, customer-harm guardrails,
and fixed-allocation power checks. A synthetic audit shows how missing assignments or events can
leave internal checks passing. The synthetic decision remains `continue_testing`: the evidence does
not justify rollout. Retrospective campaign associations remain non-causal.

[Power + guardrail precision](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/3beb6ce8c6790d633dba03c98cd1e5e8786934bf/docs/sample-size-sensitivity.md)
· [Feed observability limits](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/78d0e8ff41f776143fa46f28137d6bff67576bfd/docs/feed-observability-audit.md)
· [Risk-ratio checks](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/bb2b0fec08de5ecf69f4ad84e271708e0ffed36a/docs/analysis-contract.md#prospective-factorial-family)
· [Funnel checks](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/bb2b0fec08de5ecf69f4ad84e271708e0ffed36a/docs/analysis-contract.md#7-funnel-contract)

#### [Review Sentiment Reliability](https://github.com/Sean-Titian/review-sentiment-reliability)

A synthetic-only reliability harness for review-text triage, with duplicate-aware, grouped,
temporal, negative-control, and capacity checks. Its character-trigram duplicate candidate failed
the adoption gate and was rejected; it did not replace the current equality-based split. The
rating-derived target may be redundant when ratings are visible, and real operational value
remains unvalidated. No real-review performance is claimed.

[Decision contract](https://github.com/Sean-Titian/review-sentiment-reliability#decision-contract)
· [Rejected-candidate report](https://github.com/Sean-Titian/review-sentiment-reliability/blob/main/reports/fuzzy-duplicate-benchmark.json)

<!-- PROFILE:PROJECTS:END -->

### How I work

Define the action, unit, timing, and cost of error. Check leakage, baselines, uncertainty, and
failure modes before optimizing a score. Keep prediction separate from intervention claims,
and make code reproducible with tests, CI, and explicit limitations.

### T-shaped direction

- **Developing depth:** experimentation, causal inference, and applied ML.
- **Demonstrated project breadth:** Python, SQL/PySpark, reproducible ML pipelines, testing, and CI.
- **Building next:** broader MLOps, cloud, and LLM systems when a project needs them—not as claims
  of current proficiency. Longer-term interest: Applied Scientist / ML Scientist.

### Evidence shipped, learning next

Conversion now rejects invalid inputs for bootstrap intervals and verifies that exported cost
and validation ceiling settings match the recorded policy. The benchmarks are unchanged: these
checks guard against reporting errors, but they cannot tell us whether the labels are complete.

Choosing which requests to review is different from choosing which outcomes to measure. Next, I
would verify the sampling design and whether the outcome windows had closed before drawing
conclusions from a change in model performance.

Lifecycle now includes zero failures in its supplementary risk-ratio correction and checks that each
later funnel stage is reached on the same row as the previous stage. The public synthetic decision
is unchanged. For a real experiment, I would still verify matched user-level baselines and independent
source coverage before interpreting the result.

For review triage, the next evidence is an independently labelled, operationally useful target
with clear reuse rights, plus human-adjudicated duplicate evidence.

<p align="center">
  <sub>Measure carefully · Build responsibly · Improve in public</sub>
</p>
