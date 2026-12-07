# Security considerations

No authentication, authorization, collectors, inference, correlation or operational explanation is implemented. Keep both services bound to loopback and use synthetic data for demonstrations. Do not describe this foundation as production-ready or as protecting a network.

Credentials belong in ignored environment files or future secret management. VITE-prefixed browser variables are public. CORS does not authenticate requests. Validate inputs at boundaries and enforce referential and authorization rules in future services. Do not expose stack traces or sensitive telemetry in HTTP errors.

Network and process data can identify users and reveal private behavior. Agree authorized scope, minimization, access controls, retention and deletion before collection. Keep packet captures, database backups, notebook outputs and screenshots containing real data out of Git. .gitignore cannot undo a leak; rotate exposed secrets and plan remediation.

Future model artifacts must come from trusted sources. Unsafe deserialization may execute code. Evaluation must account for false positives, false negatives and distribution shift. Confidence is not guaranteed probability. Correlation is uncertain association; SHAP is model explanation, not causal evidence. Automated blocking and process termination remain outside scope.

Dependency checks and passing tests reduce known defects but do not prove security. Before any operational or public launch require a dedicated review, authenticated access, restricted DB networking, HTTPS, production secrets/CORS, reviewed legal pages and explicit owner authorization.
