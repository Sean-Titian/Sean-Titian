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

#### [Lifecycle Email Experimentation](https://github.com/Sean-Titian/lifecycle-email-experimentation)

A messaging case study separating limited retrospective evidence from an executable synthetic
experiment rehearsal: fixed-window ITT, multiplicity-aware inference, customer-harm guardrails,
and fixed-allocation power checks. A synthetic audit shows how missing assignments or events can
leave internal checks passing. The synthetic decision remains `continue_testing`: the evidence does
not justify rollout. Retrospective campaign associations remain non-causal.

[Power + guardrail precision](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/3beb6ce8c6790d633dba03c98cd1e5e8786934bf/docs/sample-size-sensitivity.md)
· [Feed observability limits](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/78d0e8ff41f776143fa46f28137d6bff67576bfd/docs/feed-observability-audit.md)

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

The sampling case made a distinction concrete: deciding which requests to review is not the same
as deciding which outcomes to measure. Next, I would verify how labels were sampled and whether
their outcome windows were complete before interpreting changes in a score's performance.
For experiments, I would also verify matched user-level baselines and independent source coverage.
For review triage, the next evidence is an independently labelled, operationally useful target
with clear reuse rights, plus human-adjudicated duplicate evidence.

<p align="center">
  <sub>Measure carefully · Build responsibly · Improve in public</sub>
</p>
