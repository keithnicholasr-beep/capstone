# Manual integration guide

All eight tutorials describe future work. They do not supply completed reserved implementations. Begin with agreed contracts and isolated development data.

## 1. Dataset preprocessing

Status: intentionally unimplemented for Member 3.

Prerequisites: Python, tabular data, missing values and train/test separation.

Future files to create: ml/preprocessing.py (future).

Existing files to modify: ml/datasets/README.md and docs/team-interfaces.md.

Expected input/output: Licensed dataset rows -> documented feature matrix and labels.

1. Inspect the dataset license, labels, columns, units and collection conditions. Keep raw authorized data in ignored ml/datasets and record a checksum in a separate safe manifest.
2. Write a feature-schema proposal before code: ordered names, numeric types, units and missing-value policy. Compare every proposed feature with what the collectors can actually provide.
3. Choose the evaluation split before fitting any transform. Keep related sessions or hosts together where needed to avoid leakage. Fit transforms only on training data.
4. Create preprocessing.py yourself, with explicit input and output validation. Preserve feature order and transform metadata for later inference. Do not derive labels from information unavailable at prediction time.

Acceptance checks: Verify a held-out example uses training-fitted transforms, output columns stay in the agreed order, missing/invalid values fail clearly, and rerunning with the same data/settings is reproducible.

Common mistakes: Fitting scaling on the full dataset leaks test information. Dropping columns without updating schema metadata breaks inference. Training on fields that collectors cannot supply prevents deployment.

Official resource: https://scikit-learn.org/stable/common_pitfalls.html

## 2. Training and evaluation

Status: intentionally unimplemented for Member 3.

Prerequisites: Preprocessing tutorial, class imbalance, precision, recall and train/test methodology.

Future files to create: ml/notebooks/training.ipynb (future).

Existing files to modify: frontend/src/data/mock/index.js evaluation export and frontend/src/pages/ModelPerformance.jsx (later).

Expected input/output: Training features and labels -> evaluated candidate plus genuine metric/provenance record.

1. Keep training experiments separate from the untouched final test set. Record split strategy, seed, feature schema and dependency versions.
2. Select and compare candidate approaches yourself. Explain the tradeoffs and false-positive cost rather than optimizing a single headline score.
3. Calculate precision, recall, F1, false-positive rate and confusion counts on appropriate held-out data. Record class order and threshold. A score without dataset/version provenance is incomplete.
4. Design a future evaluation response contract before adding an endpoint. Replace unavailable frontend fields only with reviewed genuine results. Keep the current page unavailable until that integration is complete.

Acceptance checks: Check confusion-matrix totals against evaluated rows, verify per-class definitions, reproduce the experiment and have a teammate inspect leakage risks.

Common mistakes: Treating accuracy as sufficient for rare attacks, tuning on the final test set, confusing false-positive rate with one minus precision, and inventing UI values.

Official resource: https://scikit-learn.org/stable/modules/model_evaluation.html

## 3. Model persistence

Status: intentionally unimplemented for Member 3.

Prerequisites: Training tutorial, file formats, trusted inputs and dependency compatibility.

Future files to create: ml/artifacts/model metadata and artifact (future).

Existing files to modify: ml/artifacts/README.md and .gitignore.

Expected input/output: Reviewed model/preprocessor -> versioned trusted artifact bundle.

1. Choose a persistence format only after understanding compatibility and code-execution risks. No artifact format or loader has been implemented for you.
2. Record model version, feature-schema version, ordered features, class labels, preprocessing metadata, training-data provenance, evaluation record and package versions.
3. Implement saving and loading yourself in future ML code. Keep artifacts under ignored ml/artifacts and distribute only through an authorized trusted channel with checksums.
4. Verify that the chosen format preserves the complete transform-plus-model behavior. Do not silently retrain or fall back to synthetic predictions when loading fails.

Acceptance checks: Compare predictions before and after your own persistence round trip using fixed approved examples; test missing files, incompatible versions and checksum mismatch.

Common mistakes: Loading an untrusted pickle can execute code. Saving only the estimator while losing preprocessing makes future inputs inconsistent.

Official resource: https://scikit-learn.org/stable/model_persistence.html

## 4. Prediction service

Status: intentionally unimplemented for Member 3.

Prerequisites: Validated feature schema, trusted persisted artifact and Python error handling.

Future files to create: backend/app/services/prediction.py (future).

Existing files to modify: backend/app/schemas/contracts.py PredictionRequest; app/config.py (future model configuration).

Expected input/output: Versioned ordered features -> proposed class, score semantics and model version.

1. Agree the output schema first, including what score means and whether it is calibrated. The current finite-number features map is only a generic request boundary.
2. Create the future service yourself. Plan model initialization at application lifecycle startup, not once per HTTP request. Define a clear failure mode if an artifact is missing.
3. Validate names, order, types, units and schema version before any model call. Apply the same preprocessing used in training.
4. Keep prediction separate from persistence and alert creation. Specify errors that distinguish invalid input, unavailable model and unexpected failures. Do not invent a heuristic fallback.

Acceptance checks: Test fixed approved inputs, unknown/missing features, schema mismatch and model-unavailable paths. Ensure no request can trigger training.

Common mistakes: Sorting feature names alphabetically instead of using the training order, treating scores as guaranteed probabilities, and hiding artifact errors.

Official resource: https://scikit-learn.org/stable/user_guide.html

## 5. ML-to-FastAPI integration

Status: intentionally unimplemented for Member 3.

Prerequisites: Prediction service tutorial, HTTP errors, Pydantic response models.

Future files to create: backend/app/services/prediction.py and future response schema.

Existing files to modify: backend/app/api/detections.py predict; app/main.py lifecycle; schemas/contracts.py.

Expected input/output: POST /api/detections/predict -> validated request -> future service -> validated response.

1. Trace today: FastAPI parses JSON into PredictionRequest before predict runs. Invalid payloads return 422; valid ones return 501. The route does not access a model.
2. After your service works independently, introduce a response model with explicit version and score fields. Document every change in api-reference and tests.
3. Replace the 501 inside predict yourself with a service call and intentional error translation. Keep internal file paths and credentials out of responses.
4. Decide separately whether and how a prediction becomes a Detection record. Inference, storage and alert generation are distinct operations and should not be silently coupled.

Acceptance checks: Use Swagger with a valid request, a missing feature, an unavailable model and an internal failure. Replace the current 501 test only after genuine behavior is independently verified.

Common mistakes: Returning HTTP 200 with an error string, swallowing exceptions, and adding invented confidence to satisfy the UI.

Official resource: https://fastapi.tiangolo.com/tutorial/response-model/

## 6. Frontend-to-backend integration

Status: intentionally unimplemented for Member 3.

Prerequisites: JavaScript promises, React state/effects, HTTP methods/status codes and CORS.

Future files to create: frontend/src/services/api.js (future, intentionally absent).

Existing files to modify: App.jsx; pages/*.jsx; data/mock/index.js; components/ui/Common.jsx DataState.

Expected input/output: HTTP JSON envelope -> explicit page state -> table/chart props.

1. First test /api/health outside React and inspect the HTTP status and JSON. Decide a VITE_API_BASE_URL value in a future frontend environment file; browser variables are public and must never contain secrets.
2. Write the API client yourself. No fetch, Axios, polling or WebSocket implementation is supplied. Plan cancellation, non-2xx errors and JSON validation. Never silently replace a failed real request with fixtures.
3. Integrate one page at a time: health/status, hosts, flows, alerts list, alert detail, then summary. Replace the relevant mock import with explicit loading/error/data state. Unwrap response.data and preserve response.metadata for the visible data-source label.
4. Use DataState for loading/error/empty presentation. Keep hooks unconditional and clean up effects. Keep sorting/pagination local only while the API returns the complete set; agree server pagination before data grows.
5. Use browser Network tools to distinguish connection refused, wrong base URL, CORS, 404, 422 and 500. The frontend origin must exactly match CORS_ORIGINS, including scheme and port.

Acceptance checks: Stop the backend and verify an honest error; test empty responses, direct navigation, cancellation on route change, missing IDs and no duplicate requests caused by effects. Confirm the demo label changes only when the source actually changes.

Common mistakes: Calling the backend inside render, putting secrets in VITE variables, assuming localhost and 127.0.0.1 are the same origin, and retaining synthetic fallback.

Official resource: https://react.dev/learn/synchronizing-with-effects

## 7. SHAP integration

Status: intentionally unimplemented for Member 3.

Prerequisites: Trusted model, feature order, prediction service and explanation semantics.

Future files to create: backend/app/services/explanations.py (future).

Existing files to modify: schemas/contracts.py Contribution and Alert.explanation; models/entities.py Detection.explanation; pages/AlertInvestigation.jsx.

Expected input/output: Same model/input/background context -> class-specific feature contributions with units.

1. Study the explainer appropriate to your trained model and choose an authorized background dataset. SHAP explains a model output relative to a reference, not causality or proof of an incident.
2. Define schema extensions for base value, output scale, target class, model version and feature-schema version before calculating anything. Current Contribution is a minimal proposed item shape.
3. Implement the explanation service yourself using exactly the model and transformed input used for prediction. Serialize finite ordinary JSON numbers and preserve positive/negative signs.
4. Integrate the service and database record manually. Only then replace the unavailable panel with a contribution chart that labels target class, units, baseline and provenance. Handle explanation failure separately from prediction failure.

Acceptance checks: Check feature names/order, shape for multiclass outputs, signed values, additivity where applicable and model-version agreement. Keep unknown explanations null.

Common mistakes: Presenting SHAP as causal evidence, mixing classes or scales, using a different preprocessing transform, and normalizing away negative contributions.

Official resource: https://shap.readthedocs.io/en/latest/

## 8. Telemetry, storage and correlation

Status: intentionally unimplemented for Member 3.

Prerequisites: Team contracts, networking, process identity, UTC timestamps and SQL transactions.

Future files to create: backend/app/services/telemetry.py and correlation.py (future); collector modules (future).

Existing files to modify: api/telemetry.py submit_network/submit_host; models/entities.py; schemas/contracts.py; fixture services and UI pages later.

Expected input/output: Authorized observations -> raw records -> uncertain association -> contextual alert.

1. Agree collector ownership and exact payload examples with teammates. Resolve flow windows, UTC clock synchronization, ID generation, PID reuse, permission requirements and privacy minimization.
2. Implement database writes yourself after initializing an isolated development database. Validate and commit a coherent transaction; handle duplicates and retries explicitly. Replace 501 only when actual ingestion works.
3. Keep raw flows/process observations separate from model detections, correlation evidence and administrator-facing alerts. Database foreign keys do not prove that a flow belongs to a process.
4. Implement correlation yourself with a documented method and uncertainty policy. Unknown host/process and confidence remain null when evidence is insufficient. Enforce consistency when a process and host are both referenced.
5. Build alert serialization from real joined records only after inference/correlation are ready. Preserve source and model provenance and chronological evidence. Then replace mock GET services and manually integrate the UI.

Acceptance checks: Test unauthorized scope outside the app as part of deployment planning; within local tests check invalid references, duplicate observations, out-of-order timestamps, PID reuse, unknown associations and rollback on failure. Verify no records are claimed stored after a failed transaction.

Common mistakes: Using PID alone as identity, mixing local and UTC time, confusing correlation with certainty, and creating alerts directly from every raw event.

Official resource: https://docs.sqlalchemy.org/en/21/tutorial/

## Page-by-page replacement map

| Page | Current fixture input | Consumer | Future endpoint |
| --- | --- | --- | --- |
| Overview | summary, traffic, alerts, hosts | Metric, TrafficChart, recent rows | /api/dashboard/summary plus flows/alerts/hosts; current summary does not include chart bins |
| NetworkActivity | flows | filtered rows -> DataTable | /api/network/flows |
| HostMonitoring | hosts, processes, flows | selected host, process table, connections | /api/hosts, /api/hosts/{host_id}/processes, /api/network/flows |
| SecurityAlerts | alerts, hosts | filter/sort/pagination | /api/alerts and hosts |
| AlertInvestigation | alerts, flows, hosts, processes | field lists, evidence, timeline | /api/alerts/{alert_id} plus related records; agree enriched detail contract |
| ModelPerformance | evaluation, all null | metric and matrix unavailable states | Future evaluation endpoint, not implemented |
| SystemStatus | system | readiness rows | /api/health plus future measured status contract |

All imports resolve through frontend/src/data/mock/index.js. Future collection responses currently have no server pagination parameters. Health is not an envelope. Alert detail contains IDs rather than embedded flow/process objects; do not assume a complete investigation can be built from one existing response.

Recommended order: agree collector/feature contracts; learn Git and HTTP; implement preprocessing and evaluation; implement persistence; build inference independently; initialize and test DB; integrate telemetry and uncertain correlation; integrate inference/explanations and real GET serialization; connect frontend one page at a time. Some telemetry work can proceed alongside ML once contracts are agreed. End with cross-layer tests and privacy review, not a public launch.
