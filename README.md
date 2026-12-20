# Power BI

[Open the course](https://snowwulf96.github.io/powerbi-basics/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Power Query, semantic models, DAX, reports, refresh, and row-level security.

30 lessons across 10 modules. Each lesson includes a core explanation, a worked example, an exercise, hints, a solution, and a quiz. The course also has a searchable reference, downloads, and browser-local progress.

## Learning path

Useful first: [SQL Foundations](https://snowwulf96.github.io/sql-basics/), [Database Design](https://snowwulf96.github.io/database-design/), [Data Analysis](https://snowwulf96.github.io/data-analysis-basics/).

| Module | Topic | Lessons | Coverage |
| --- | --- | --- | --- |
| 1 | Understand the Power BI pieces | 3 | Desktop and service have different jobs; A model is not the same thing as a report; Reusable preparation still needs ownership and sequencing |
| 2 | Prepare data with Power Query | 3 | M steps are expressions with explicit types; Parameters and folding solve different problems; Merge enriches rows; append stacks them |
| 3 | Build a model whose filters are understandable | 3 | Declare the fact grain before drawing the star; A relationship is a filter path, not a stored join; Order date and ship date are different roles |
| 4 | Understand what a DAX calculation evaluates | 3 | A measure answers the current query; SUMX evaluates an expression for each row; BLANK, zero, and distinct counts need a policy |
| 5 | Change context deliberately | 4 | CALCULATE modifies a filter context; CALCULATE can turn row context into filters; A variable keeps the result evaluated where it is defined; A percentage denominator needs a deliberate filter scope |
| 6 | Use dates as a deliberate analytical dimension | 2 | Build one reliable date table; Compare the same period and explain completeness |
| 7 | Design reports people can interpret | 3 | Choose a visual from the question; Interactions and drillthrough must preserve intended context; Accessibility includes navigation and interpretation |
| 8 | Choose storage and operate refresh | 3 | Import, DirectQuery, and composite models have tradeoffs; A refresh needs a reachable source and managed credentials; Incremental refresh needs non-overlapping partitions |
| 9 | Secure the model and govern its use | 3 | RLS restricts consumers, not workspace editors; Hiding a field is not object-level security; A trusted model has owners, definitions, and a change path |
| 10 | Measure performance and release with evidence | 3 | Measure the interaction before optimising it; Reduce unnecessary model work without changing the question; Release a correct, understandable, operable report |

## Practice environment

Browser exercises run locally in a pinned Pyodide 0.27.7 Python runtime, with SQLite when needed. They do not connect to a production database or cloud account. SQL practice uses SQLite; database-specific syntax and behaviour are labelled. Each run starts with fresh sample data and temporary files.

30 lessons also include explicitly labelled external-tool labs. Those need the named tool or platform and suitable access; they are not executed by the browser or the local curriculum test suite. Cloud labs may incur costs if you choose to run them.

Progress and drafts are saved in this browser only, without an account or cross-device sync. Clearing browser storage clears progress. Download code you want to retain. Do not paste secrets.

## Develop and verify

Use Node.js 22+ and Python 3 with SQLite. There are no npm dependencies.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The server prints a localhost URL. Serve over HTTP rather than opening index.html directly. GitHub Actions checks the course and deploys main-branch pushes to GitHub Pages.

Content is in curriculum.js. Branding is in course.js. Static output is built into dist/.

## Verification and limits

The recorded run passed 128 execution checks and 8 engine/metadata tests. See [REVIEW.md](REVIEW.md) and [verification.json](verification.json). These checks catch specified mistakes, not every possible incorrect program.

## Primary references

- [Power BI overview](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview)
- [Get started with Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-getting-started)
- [Dashboards and reports](https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards)
- [Reusable preparation with dataflows](https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-introduction-self-service)
- [Lineage view](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-data-lineage)
- [Data refresh](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
- [Power Query M specification](https://learn.microsoft.com/en-us/powerquery-m/power-query-m-language-specification)
- [Power Query data types](https://learn.microsoft.com/en-us/power-query/data-types)
- [Query evaluation and folding](https://learn.microsoft.com/en-us/power-query/power-query-folding)
- [Power Query parameters](https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)
- [Merge queries](https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
- [Append queries](https://learn.microsoft.com/en-us/power-query/append-queries)
- [Star schema in Power BI](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
- [Model relationships](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
- [Active and inactive relationships](https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)
- [Calculation options](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculations-options)
- [DAX SUMX](https://learn.microsoft.com/en-us/dax/sumx-function-dax)
- [DAX context](https://learn.microsoft.com/en-us/dax/dax-overview)
- [DAX DIVIDE](https://learn.microsoft.com/en-us/dax/divide-function-dax)
- [DAX comparison operators](https://learn.microsoft.com/en-us/dax/dax-operator-reference)
- [DAX DISTINCTCOUNT](https://learn.microsoft.com/en-us/dax/distinctcount-function-dax)
- [DAX CALCULATE](https://learn.microsoft.com/en-us/dax/calculate-function-dax)
- [DAX KEEPFILTERS](https://learn.microsoft.com/en-us/dax/keepfilters-function-dax)
- [Use DAX variables](https://learn.microsoft.com/en-us/dax/best-practices/dax-variables)
