# Power BI

[Open the course](https://snowwulf96.github.io/powerbi-basics/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Power Query, semantic models, DAX, reports, refresh, and row-level security.

30 focused lessons in 10 modules, with 19 linked concept guides. Each guide uses a course example and links to primary documentation. Lessons keep definitions optional rather than inserting a glossary wall into the exercise. Related commands and methods are grouped around useful tasks.

Practice includes runnable examples, challenges, hints, solutions, and a quick concept question. Progress stays in this browser only; there is no account or cross-device sync.

## Learning path

Useful first: [SQL Foundations](https://snowwulf96.github.io/sql-basics/), [Database Design](https://snowwulf96.github.io/database-design/), [Data Analysis](https://snowwulf96.github.io/data-analysis-basics/).

| Module | Topic | Lessons |
| --- | --- | --- |
| 1 | Understand the Power BI pieces | Desktop and service have different jobs; A model is not the same thing as a report; Reusable preparation still needs ownership and sequencing |
| 2 | Prepare data with Power Query | M steps are expressions with explicit types; Parameters and folding solve different problems; Merge enriches rows; append stacks them |
| 3 | Build a model whose filters are understandable | Declare the fact grain before drawing the star; A relationship is a filter path, not a stored join; Order date and ship date are different roles |
| 4 | Understand what a DAX calculation evaluates | A measure answers the current query; SUMX evaluates an expression for each row; BLANK, zero, and distinct counts need a policy |
| 5 | Change context deliberately | CALCULATE modifies a filter context; CALCULATE can turn row context into filters; A variable keeps the result evaluated where it is defined; A percentage denominator needs a deliberate filter scope |
| 6 | Use dates as a deliberate analytical dimension | Build one reliable date table; Compare the same period and explain completeness |
| 7 | Design reports people can interpret | Choose a visual from the question; Interactions and drillthrough must preserve intended context; Accessibility includes navigation and interpretation |
| 8 | Choose storage and operate refresh | Import, DirectQuery, and composite models have tradeoffs; A refresh needs a reachable source and managed credentials; Incremental refresh needs non-overlapping partitions |
| 9 | Secure the model and govern its use | RLS restricts consumers, not workspace editors; Hiding a field is not object-level security; A trusted model has owners, definitions, and a change path |
| 10 | Measure performance and release with evidence | Measure the interaction before optimising it; Reduce unnecessary model work without changing the question; Release a correct, understandable, operable report |

## Practice environment

Python and SQLite exercises run in pinned Pyodide 0.27.7 with fresh sample data. Vendor-specific syntax and platform labs are labelled. Browser models do not run DAX/M, Spark, Terraform, Kubernetes, Argo, or cloud administration.

30 lessons have optional external labs with their required tools and permissions stated. AD, Microsoft 365, Power BI, cloud, and other vendor services were not provisioned or changed by this course. Some portable Bash/CMD/Git examples were separately run in isolated practice folders; the central release report records that exact scope.

## Develop and check

Use Node.js 22+ and Python 3 with SQLite. No npm dependencies are required.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The build writes dist/. GitHub Actions checks and publishes main-branch updates to Pages. Use HTTP localhost, rather than opening index.html as a file. Lessons are in curriculum.js and any imported lesson files; linked guide content is in concepts.js.

## Recorded verification

11 engine/metadata tests and 128 execution checks passed. These establish the specified contracts, not correctness of arbitrary submissions or production configuration. See [REVIEW.md](REVIEW.md), [verification.json](verification.json), and the [central coverage review](https://github.com/SnowWulf96/data-learning-hub/blob/main/COVERAGE.md).
