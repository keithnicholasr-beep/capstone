# Extending SentinelAI

Make one change at a time, run the relevant checks, and update its contract and documentation together. Future integrations remain your implementation work.

## Add a page and navigation item

Create frontend/src/pages/YourPage.jsx as a simple function component. Import PageHeader and existing UI helpers. Add its import and Route in App.jsx, then add one navigation tuple [path, label, LucideIcon] in the appropriate navigation group. Keep contextual pages out of primary navigation. Check direct URL loading, document title, active link, keyboard focus and browser back. A production host must rewrite non-asset routes to index.html; Vite already supports this during development. No hosting was configured.

## Add a reusable component

Start with ordinary JSX in the consuming page. Extract it only if another page needs the same behavior. Place general controls in components/ui, tabular behavior in components/tables, and chart-specific presentation in components/charts. Define explicit props and keep data loading outside presentation. Reuse CSS variables, focus outlines and meaningful HTML labels. Test empty and long values, not only the happy path.

## Add a chart or metric

Choose a known quantity and unit. Derive fixture values deterministically in data/mock/index.js from records rather than inventing totals. Add a chart component with Recharts, labelled axes, textual values and a reduced prop; reuse TrafficChart's theme and tooltip pattern. For metrics, reuse Metric and pass null as unavailable until genuine data exists. Add precision/recall fields only with real evaluation provenance. Never turn a fixture chart into a continuously changing live display.

## Add a table column or filter

In the relevant page's columns array, add a stable key, label and optional render function. Ensure the row has a value that can be sorted coherently. Numeric fields should remain numbers. DataTable sorts a copy, then paginates it. Derived display names need a comparable underlying value if their ordering matters. Update search/filter conditions and reset pagination when filter inputs change. Verify sorting in both directions and empty results.

## Add a severity or alert category

Update utils/format.js severities, theme tokens and Badge styles; extend Pydantic Literal values and SQLAlchemy CheckConstraint; update matching frontend/backend fixtures and distribution logic. Existing PostgreSQL constraints do not change automatically: plan a migration. Add a category field separately from severity when the concept is different. Do not use a new color as the only explanation.

## Add a backend endpoint

Choose an existing api module or create a narrowly named one. Define request/response Pydantic models in schemas/contracts.py; register a new router in main.py if needed. Keep HTTP work in the route and straightforward application operations in a service. Add tests for valid, invalid and missing records; update docs/api-reference.md and regenerate OpenAPI. Do not add an endpoint that claims reserved functionality has been implemented. Future model-evaluation and measured status endpoints need agreed contracts first.

## Change a Pydantic field or database table

Specify type, units, bounds, nullability and meaning before coding. Update contracts.py and consuming pages/services/tests/fixtures. A nullable field means unknown or absent; it should not automatically become zero. For persistence, update entities.py, identify affected indexes/foreign keys/constraints, back up useful data and make an explicit migration. init_db only creates missing tables and cannot upgrade old ones. Do not delete records to make an incompatible schema look successful.

## Add fixture records

Edit both data/mock/fixtures.json copies together and run test_fixture_integrity. Use documentation/private IP ranges, unique IDs, valid references, finite values and aware UTC timestamps. Extend summaries from records. Keep predictions and explanations null until genuine integration; a UI fixture status is not a model result. New timeline events must describe authored evidence honestly and remain chronological.

## Extend investigation

AlertInvestigation.jsx finds an alert by route parameter and joins local fixture IDs. Add a section using FieldList or a useful chart, preserve missing-context states and provide provenance. Add required response contracts before replacing imports with real responses. A SHAP chart requires signed contributions, class, scale, baseline and matching model version; the current unavailable state is intentional.

## Change themes, motion or scroll sections

Change tokens.css once and rerun contrast measurements for text/semantic colors against canvas, surface and elevated backgrounds. Keep light and dark variants coherent. For motion, follow docs/motion-system.md: reuse Reveal for a noncritical section, keep content visible, use the central durations and test effective reduced motion. The CSS view-timeline divider is optional decoration; unsupported browsers must still have a complete usable page. Do not animate every row or delay alert counts.
