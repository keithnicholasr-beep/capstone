# Contributing to capstone

SentinelAI is the product. capstone is the existing repository. Read docs/setup.md for reproducible local startup and docs/git-workflow.md for manual version-control steps. Keep changes small and understandable. Use short-lived feature branches and one teammate review before merging.

Run `npm ci` and `npm run build` in frontend. Run `.venv/Scripts/python.exe -m pytest -q` in backend on Windows, or `.venv/bin/python -m pytest -q` on Linux/macOS. Inspect changed pages at 375, 768, 1024, 1440 and 1920 pixels in both themes. Verify reduced motion, keyboard focus, missing data, contracts and synthetic labels.

Do not introduce collectors, preprocessing, training, artifact loading, inference, SHAP, correlation or browser API calls as incidental scaffold changes. Those are Member 3's manual learning tasks and should be reviewed in their own later PRs. Do not imply an integration exists when only a contract exists. Review units, nullable references, timezone handling and fixture identity together.

Never commit .env, credentials, packet captures, sensitive host records, datasets, artifacts or notebook outputs containing private information. Preserve dependency licenses. Update docs and examples with code changes. Fill the PR template with actual test results and limitations. Do not publish or deploy without the owner's explicit authorization.
