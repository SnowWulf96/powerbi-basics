// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "power-bi-desktop-service-pbix-and-semantic-models",
    "title": "Power BI Desktop, service, PBIX, and semantic models",
    "pattern": "Desktop|service|PBIX|semantic.model|dataset",
    "explanation": "Power BI Desktop is an authoring application. The Power BI service hosts and shares supported published content. A PBIX is a Power BI Desktop file. A semantic model defines data, relationships, and calculations that reports query; it is not the same thing as the visual layout.",
    "example": "Several reports can use one shared semantic model. A report change and a model permission change therefore affect different parts of the system.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview"
  },
  {
    "id": "reports-dashboards-and-dataflows",
    "title": "Reports, dashboards, and dataflows",
    "pattern": "report|dashboard|dataflow|lineage",
    "explanation": "A report contains interactive pages of visuals. A dashboard is a service canvas of pinned tiles, rather than a synonym for any report page. A dataflow provides reusable data preparation under its product’s capabilities. Reusing data still requires ownership, refresh coordination, and lineage.",
    "example": "A dataflow refresh finishing does not by itself prove a downstream imported semantic model refreshed afterwards.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-introduction-self-service"
  },
  {
    "id": "power-query-m-steps-and-types",
    "title": "Power Query, M, steps, and types",
    "pattern": "Power.Query|\\bM\\b|step|type",
    "explanation": "Power Query prepares data using the M expression language. A query commonly names a sequence of intermediate steps, each producing a value used later. Types distinguish text, numbers, dates, and other values; displaying a formatted value does not prove its underlying type.",
    "example": "A column containing the text \"12\" must be converted appropriately before numeric arithmetic. Renaming a step does not change what its expression does.",
    "reading": "https://learn.microsoft.com/en-us/powerquery-m/power-query-m-language-specification"
  },
  {
    "id": "parameters-and-query-folding",
    "title": "Parameters and query folding",
    "pattern": "parameter|folding|push",
    "explanation": "A parameter is a named input used by a query. Query folding translates supported transformations into work performed by the data source. It depends on the connector, source, and steps; a parameter or an early filter does not automatically guarantee folding.",
    "example": "A supported source-side date filter may reduce transferred rows. A local entered-data table has no remote database to fold work into.",
    "reading": "https://learn.microsoft.com/en-us/power-query/power-query-folding"
  },
  {
    "id": "merge-append-keys-and-row-counts",
    "title": "Merge, append, keys, and row counts",
    "pattern": "merge|append|join|duplicate",
    "explanation": "Merge combines related rows using matching keys; append stacks rows from queries. A key identifies the intended match. Multiple matches can multiply merged output rows, so verify key uniqueness and resulting totals rather than assuming every merge enriches one row with exactly one row.",
    "example": "Appending January and February sales adds rows. Merging sales to a product table adds product fields and can duplicate sales when product keys repeat.",
    "reading": "https://learn.microsoft.com/en-us/power-query/merge-queries-overview"
  },
  {
    "id": "fact-grain-dimensions-and-star-schemas",
    "title": "Fact grain, dimensions, and star schemas",
    "pattern": "grain|fact|dimension|star",
    "explanation": "Grain states what one fact row represents, such as one sale line. Dimension tables describe things such as products and dates. A star schema connects these dimensions to a fact table so filtering and summarising have an understandable structure.",
    "example": "Order-level delivery cost repeated on every line is not safely additive at sale-line grain.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
  },
  {
    "id": "cardinality-filter-direction-and-relationships",
    "title": "Cardinality, filter direction, and relationships",
    "pattern": "cardinalit|relationship|direction|filter.path",
    "explanation": "Cardinality describes allowed matching counts, such as one dimension row to many fact rows. Filter direction determines how filters travel through a model relationship. A relationship is a query-time filtering path; it is not a permanent physical join that copies columns into the fact table.",
    "example": "Selecting one product in a dimension can filter related sales. Bidirectional filters can introduce unexpected paths or ambiguity and need deliberate justification.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand"
  },
  {
    "id": "active-and-inactive-relationships",
    "title": "Active and inactive relationships",
    "pattern": "active|inactive|date.role",
    "explanation": "An active relationship is a default filter path. An inactive relationship is defined but does not automatically carry filters. Role-playing dimensions describe different uses of the same kind of thing, such as order date versus ship date; a calculation can deliberately use a suitable inactive relationship.",
    "example": "A report labelled shipped revenue should not quietly filter by order date. USERELATIONSHIP can enable a specified relationship within an appropriate calculation.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive"
  },
  {
    "id": "dax-measures-and-calculated-columns",
    "title": "DAX, measures, and calculated columns",
    "pattern": "DAX|measure|calculated.column",
    "explanation": "DAX, Data Analysis Expressions, defines calculations in the model. A measure is evaluated for the current query context. A calculated column produces a per-row model column under the storage mode’s supported behaviour; imported calculated-column values are computed on refresh and stored.",
    "example": "Revenue = SUM(Sales[Amount]) responds to report filters. A stored line amount is a different kind of calculation from a dynamic total measure.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculations-options"
  },
  {
    "id": "row-context-filter-context-and-sumx",
    "title": "Row context, filter context, and SUMX",
    "pattern": "row.context|filter.context|SUMX|iterator",
    "explanation": "Row context identifies the current row during a row-by-row calculation. Filter context defines the permitted values or rows for a calculation. SUMX iterates a table, evaluates an expression for each row, then sums the results. Row context alone does not automatically filter every aggregation to that row.",
    "example": "SUMX(Sales, Sales[Quantity] * Sales[UnitPrice]) evaluates the product for each iterated sale. A region slicer contributes filter context to the query.",
    "reading": "https://learn.microsoft.com/en-us/dax/dax-overview"
  },
  {
    "id": "calculate-and-context-transition",
    "title": "CALCULATE and context transition",
    "pattern": "CALCULATE|context.transition|KEEPFILTERS|REMOVEFILTERS",
    "explanation": "CALCULATE evaluates an expression in a modified filter context. With a row context present, it can turn current-row values into filters, called context transition. Its filter arguments, and functions such as KEEPFILTERS or REMOVEFILTERS, control which filters are replaced, intersected, or removed.",
    "example": "A percentage of all regions needs a deliberate denominator scope. Removing the region filter should not accidentally remove a date filter the question still requires.",
    "reading": "https://learn.microsoft.com/en-us/dax/calculate-function-dax"
  },
  {
    "id": "dax-variables-and-evaluation-context",
    "title": "DAX variables and evaluation context",
    "pattern": "variable|VAR|evaluated",
    "explanation": "A DAX variable names the result of an expression evaluated where that variable is defined. Reusing the variable reuses that value; it does not rerun its definition under a later changed context. Scope and evaluation location therefore affect correctness.",
    "example": "A total saved before CALCULATE is not automatically recalculated after a new filter is introduced inside that CALCULATE.",
    "reading": "https://learn.microsoft.com/en-us/dax/var-dax"
  },
  {
    "id": "blank-zero-divide-and-distinct-counts",
    "title": "BLANK, zero, DIVIDE, and distinct counts",
    "pattern": "BLANK|zero|DIVIDE|DISTINCTCOUNT",
    "explanation": "BLANK represents missing or absent values in DAX and is not interchangeable with a known zero in every operation. DIVIDE provides a defined response to a zero or blank denominator. A distinct count counts different values, and the chosen function’s handling of BLANK affects the result.",
    "example": "A missing target can need a blank percentage rather than a misleading 0%. DISTINCTCOUNT can include BLANK as a distinct value.",
    "reading": "https://learn.microsoft.com/en-us/dax/divide-function-dax"
  },
  {
    "id": "date-tables-and-time-intelligence",
    "title": "Date tables and time intelligence",
    "pattern": "date.table|time.intelligence|period|calendar",
    "explanation": "A date table provides an agreed calendar with a date key and useful attributes. Time-intelligence calculations compare values over defined date sets. The date-table requirements and marking depend on the chosen classic or calendar-based features; incomplete periods still need a reporting policy.",
    "example": "Year-to-date revenue this year versus a complete prior year is not an equal-period comparison unless that is the explicit question.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables"
  },
  {
    "id": "visual-interactions-drillthrough-and-accessibility",
    "title": "Visual interactions, drillthrough, and accessibility",
    "pattern": "visual|interaction|drillthrough|accessib",
    "explanation": "A visual displays a model query result. Interactions determine how selections affect other visuals. Drillthrough navigates to detail using a defined context. Accessibility makes information usable through appropriate contrast, labels, reading order, keyboard navigation, and non-colour cues.",
    "example": "A region-selected detail page should preserve its intended region context and clearly state any filters it removes.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports"
  },
  {
    "id": "import-directquery-and-composite-models",
    "title": "Import, DirectQuery, and composite models",
    "pattern": "Import|DirectQuery|composite|storage.mode",
    "explanation": "Import stores a model copy that needs refreshing. DirectQuery sends supported queries to its source, with caching and feature-specific behaviour still relevant. Composite models combine supported model/storage arrangements; simply importing from several sources does not alone establish that a model is composite.",
    "example": "A source correction may not appear in imported data until refresh. DirectQuery still requires attention to source performance and cache behaviour.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about"
  },
  {
    "id": "refresh-gateways-credentials-and-partitions",
    "title": "Refresh, gateways, credentials, and partitions",
    "pattern": "refresh|gateway|credential|partition|incremental",
    "explanation": "Refresh updates imported data under its configured process. A gateway provides a supported connection path to sources that need it. Incremental refresh manages partitions, or segments of model data, using configured boundaries and policies. Credentials, source reachability, folding, and schedules all matter.",
    "example": "A date row on a partition boundary should belong once, commonly through an inclusive start and exclusive end. A configured schedule does not prove the source was reachable.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-configure"
  },
  {
    "id": "rls-ols-hiding-fields-and-workspace-roles",
    "title": "RLS, OLS, hiding fields, and workspace roles",
    "pattern": "RLS|OLS|security|workspace.role|hidden",
    "explanation": "RLS means row-level security and restricts permitted records for applicable consumers. OLS means object-level security and restricts access to specified model objects. Hiding a field is a usability choice, not the same access restriction. Workspace roles and edit rights affect where security rules apply.",
    "example": "Power BI workspace Admin, Member, and Contributor roles are not restricted by RLS in the same way as Viewer consumers. Test the intended consumption identity.",
    "reading": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
  },
  {
    "id": "performance-analyzer-cardinality-and-governance",
    "title": "Performance Analyzer, cardinality, and governance",
    "pattern": "performance|cardinalit|govern|release|trusted|owner",
    "explanation": "Performance Analyzer helps measure report interaction work. Column cardinality is the number of distinct values, a different use of the word from relationship match counts. Governance gives models owners, trusted definitions, access policies, and reviewable change paths.",
    "example": "A high-cardinality timestamp can add model work; reducing detail must preserve the required question. Faster visuals do not justify changing revenue meaning.",
    "reading": "https://learn.microsoft.com/en-us/power-bi/create-reports/performance-analyzer"
  }
];
