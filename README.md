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

## Hi, I'm Sean (Zishen) Tian.

I study **product experimentation and applied machine learning**. I'm pursuing an M.S. in
Spatial Economics and Data Analysis at the University of Southern California (expected 2027).
I use econometrics and software engineering to ask a practical question:
**what evidence would change a product decision?**

### Selected work

<!-- PROFILE:PROJECTS:START -->

| Case study | Decision | Evidence |
| --- | --- | --- |
| [Conversion Intelligence](https://github.com/Sean-Titian/conversion-intelligence) | Which sessions should we prioritize at entry? Exclude page views that happen later. | [Prediction timing](https://github.com/Sean-Titian/conversion-intelligence#reality-audited-results) · [Spark SQL features](https://github.com/Sean-Titian/conversion-intelligence/blob/main/docs/point-in-time-features.md) |
| [Lifecycle Email Experimentation](https://github.com/Sean-Titian/lifecycle-email-experimentation) | Which message deserves another test? Opens alone cannot establish a funding effect. | [Experiment design](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/main/docs/experiment-design.md) · [Power and customer risk](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/main/docs/sample-size-sensitivity.md) |
| [Review Sentiment Reliability](https://github.com/Sean-Titian/review-sentiment-reliability) | Which reviews should a team read first? A low rating is a proxy for a problem, not a verified support need. | [Queue budgets](https://github.com/Sean-Titian/review-sentiment-reliability#is-the-queue-better-than-random) · [Why I rejected fuzzy matching](https://github.com/Sean-Titian/review-sentiment-reliability#why-reject-fuzzy-matching) |

<!-- PROFILE:PROJECTS:END -->

These are educational case studies. The first two distinguish historical aggregates from synthetic
checks. The review study is entirely synthetic. No private records, client outcomes or production
deployments are presented here.

### Decision lab

[**Explore all three cases**](./lab/) · [Download the offline HTML](https://github.com/Sean-Titian/Sean-Titian/raw/refs/heads/main/lab/index.html)

Open the downloaded file in a browser. Change the scoring time, experiment size or review budget
to see when the recommendation changes. Every view links back to a published aggregate report.

<details>
<summary>Preview the review-budget comparison</summary>

![Synthetic example: at a 10% review budget the lift band includes random selection](./lab/preview.png)

</details>

### How I work

- **Define the decision first.** Specify the unit, action and cost of mistakes before fitting a model.
  [Experiment handoff](https://github.com/Sean-Titian/conversion-intelligence/blob/main/docs/experiment-design.md)
- **Look for missing evidence.** Good scores depend on what was observable. Balanced groups can
  hide missing events. [Label sampling](https://github.com/Sean-Titian/conversion-intelligence/blob/main/docs/synthetic-label-audit.md) · [Feed coverage](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/main/docs/feed-observability-audit.md)
- **Test what ships.** Python, SQL/PySpark, automated tests and CI support the case studies.
  [Evaluation checks](https://github.com/Sean-Titian/conversion-intelligence/blob/13b405d5687297d20b41c1f7e2db50fc193b8801/docs/model-card.md#evaluation) · [Risk ratios](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/bb2b0fec08de5ecf69f4ad84e271708e0ffed36a/docs/analysis-contract.md#prospective-factorial-family) · [Funnel checks](https://github.com/Sean-Titian/lifecycle-email-experimentation/blob/bb2b0fec08de5ecf69f4ad84e271708e0ffed36a/docs/analysis-contract.md#7-funnel-contract)

**Learning next:** distinguish likely buyers from people who would respond to an intervention,
validate predictions on future cohorts, and evaluate text ranking against independently labeled issues.
My goal is applied / product data science with strong ML engineering skills.
