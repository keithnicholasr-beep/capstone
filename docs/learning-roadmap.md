# Learning roadmap and resources

Work through the sequence with small experiments you can explain. These are official learning entry points, not a claim that every linked course is designed for absolute beginners. Links were checked where noted during this build; Uvicorn and RFC Editor sites timed out in the browsing tool and should be rechecked locally.

1. Python values, functions, modules, environments and exceptions: https://docs.python.org/3/tutorial/. First write a small local data validator without any ML.
2. HTML semantics, CSS layout and JavaScript arrays/events/promises: https://developer.mozilla.org/en-US/docs/Learn_web_development. Rebuild a small table and explain its state.
3. React components, props, state and effects: https://react.dev/learn. Trace NetworkActivity search into DataTable. Router: https://reactrouter.com/start/declarative/installation.
4. Tailwind and CSS tokens: https://tailwindcss.com/docs/installation/using-vite. Change one theme token and inspect all pages. Motion: Carbon and W3C references in motion-system.md.
5. HTTP, JSON, REST and FastAPI validation: https://fastapi.tiangolo.com/tutorial/. Use Swagger to distinguish 422 from 501. Pydantic: https://docs.pydantic.dev/latest/.
6. Relational data, SQL and transactions: https://www.postgresql.org/docs/current/tutorial.html and https://docs.sqlalchemy.org/en/21/tutorial/. Explain primary keys, foreign keys and nulls before writing ingestion.
7. Networking fundamentals: learn IP addresses, TCP/UDP ports, flow duration, packets, bytes and timestamps before choosing features. Host fundamentals: process lifetimes, PID reuse, permissions and resource sampling. Official platform references: https://learn.microsoft.com/en-us/windows/win32/procthread/processes-and-threads and https://www.rfc-editor.org/rfc/rfc9293.
8. ML leakage, splitting, model evaluation and persistence: https://scikit-learn.org/stable/user_guide.html. Follow integration tutorials 1-4. ML libraries are not installed in this scaffold.
9. SHAP interpretation and limitations: https://shap.readthedocs.io/en/latest/. Understand baseline and output scale before charting contributions.
10. Git and team review: https://git-scm.com/book/en/v2 and docs/git-workflow.md. Practice a small branch/PR with a teammate before parallel integration.
11. Docker later: https://docs.docker.com/learn/. First make local startup reproducible; containerization is not an excuse to skip understanding ports, environments and database storage.

Proposed 12-week sequence: week 1 explain scaffold and agree contracts; week 2 inspect authorized datasets and collector feasibility; week 3 initial telemetry contracts/collectors; week 4 preprocessing; week 5 model evaluation; week 6 trusted persistence and independent inference; week 7 database/backend integration; week 8 uncertain correlation; week 9 SHAP and provenance; week 10 frontend API integration; week 11 end-to-end candidate/testing; week 12 documentation, demonstration and limitations review. Dates and team assignments remain to be agreed. Public deployment is not an automatic milestone.
