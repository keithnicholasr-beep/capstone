# Frontend walkthrough

React components are functions returning JSX. Props pass data from parents; state stores local interaction choices. main.jsx mounts App inside BrowserRouter. App retains the shell while Routes selects a page. The pathname keys only the content region, so navigation does not replay the shell. Each route updates document.title and focuses main content.

NetworkActivity keeps search, protocol and status in useState. It filters the imported flows array and supplies columns and rows to DataTable. DataTable sorts a copied array, clamps page state and slices six records. Search/filter changes remount the table via its key so pagination resets. SecurityAlerts follows the same pattern; links use /alerts/:alertId. HostMonitoring stores one host ID and derives its process list. AlertInvestigation handles missing IDs and nullable references explicitly.

The mock entry module computes summary counts from records and sums byte_count into six ten-minute UTC bins. The chart uses a zero-based bytes axis and linear connections between bins; its displayed data is a fixed fixture window. ModelPerformance reads null evaluation values and does not fabricate scores. SystemStatus renders readiness, not health measurements. All nine pages retain the global Demo data label.

Theme and reduced-motion preferences are read/written in App, with an honest session-only notice if storage fails. The effective reduced flag is local preference OR OS preference. CSS variables control both themes. Sidebar width changes at desktop and becomes an icon rail on smaller screens; table containers scroll horizontally without expanding the page.

DataState provides future loading/error/empty UI. It does not initiate requests. The chart's lazy loading has a real Suspense loading state. No frontend API client exists. Member 3 replaces imports and manages asynchronous state later, following the integration map.

Actual local screenshots:

![Desktop Overview, Obsidian, synthetic fixtures](screenshots/overview-dark.jpg)

![Alert investigation, synthetic evidence and unavailable model output](screenshots/investigation-dark.jpg)
