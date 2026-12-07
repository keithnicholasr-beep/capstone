# Git and GitHub workflow

Verified starting state, 30 November 2026: C:\Users\Keith\capstone is the Git root; main is an unborn branch with no commits; git status was clean before generated files; git remote -v returned no remotes. A .git directory already existed and was preserved. No commits, staging, pushes, remote edits or visibility changes were performed. The existing GitHub capstone repository's owner and Private visibility remain unverified. Do not create another repository.

Git tracks local versions. GitHub hosts a remote copy and review workflow. The working directory contains current files; staging selects the next snapshot; a commit is a local recorded snapshot. A branch names a line of commits. A remote is a named URL; origin is conventional. A pull request proposes merging a branch and is reviewed on GitHub. A private repository is source hosting, not a running application.

First inspect:
```powershell
Set-Location "C:\Users\Keith\capstone"
git --version
git rev-parse --show-toplevel
git status
git branch --show-current
git remote -v
```
Do not run git init here: the repository already exists. For a different genuinely uninitialized directory, only after checking no parent repository contains it, `git init -b main` is a conditional manual setup command. Do not rename existing branches or rewrite history casually.

Configure your own identity if missing, using your real preferred Git name and GitHub-provided private commit email if desired:
```powershell
git config user.name "YOUR_CHOSEN_NAME"
git config user.email "YOUR_VERIFIED_COMMIT_EMAIL"
```
These placeholders are yours to supply, not inferred from Windows. Use Git for Windows and Git Credential Manager or an approved SSH setup. Never paste an access token into source, documentation or a remote URL.

Before a first commit, inspect all generated files and verify secrets and raw telemetry are absent:
```powershell
git status
git diff
git add frontend backend ml docs .github .gitignore README.md CONTRIBUTING.md THIRD_PARTY_NOTICES.md
git diff --cached --stat
git diff --cached
git commit -m "chore: initialize SentinelAI project scaffold"
```
These are manual commands, not actions performed by the assistant. Stage only reviewed files. `git add .` is broader and should be used only after checking every untracked path. .gitignore does not untrack existing files or remove exposed secrets from history. Rotate any exposed credential first, then plan history remediation explicitly.

Find the existing capstone repository in your GitHub account and copy its verified HTTPS or SSH URL. Confirm the owner and Private badge. If origin is still absent, connect that existing remote manually:
```powershell
git remote add origin https://github.com/YOUR_USERNAME/capstone.git
git remote -v
git fetch origin
git log --all --oneline --graph --decorate
```
YOUR_USERNAME means the verified repository owner, not necessarily your Windows name. If origin exists, do not add it again. `git remote set-url origin VERIFIED_URL` changes its destination and requires a deliberate manual decision. Inspect fetched history before pushing. If the remote contains commits and local history is unrelated, preserve both and reconcile deliberately, often by copying reviewed scaffold files into a separate clone of the existing history. Never force-push or blindly merge unrelated histories.

Only when main and the remote history are compatible, use `git push -u origin main`. This sends commits to the existing remote and configures upstream tracking. No push is authorized as part of scaffold generation.

Invite teammates through the existing capstone repository's Settings, Collaborators, Add people, after confirming their GitHub identities. They must accept invitations. Personal repositories offer owner and collaborator roles; organization controls differ. Give only appropriate access and never share passwords. Official verified instructions: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository.

Each collaborator chooses their own local parent directory:
```powershell
git clone https://github.com/YOUR_USERNAME/capstone.git
Set-Location capstone
```
Then follow the installation chapter. Do not copy node_modules, virtual environments, credentials or sensitive telemetry between machines. Start with independent development databases and distribute authorized datasets/artifacts separately with version, license and checksum metadata. Git LFS can be considered later for permitted large files; it does not make sensitive content safe.

Daily workflow, starting from a clean working tree:
```powershell
git switch main
git pull --ff-only origin main
git switch -c feat/example-feature
# Make and test a bounded change.
git status
git diff
git add path/to/relevant-file
git diff --cached
git commit -m "feat: describe the implemented feature"
git push -u origin feat/example-feature
```
Replace path/to/relevant-file and feat/example-feature. Open a pull request with main as base, state the behavior change and actual tests, request one teammate review, resolve comments and merge only after review. Conventional prefixes include feat, fix, docs, test, refactor and chore. Suggested branches include feat/network-collector, feat/host-monitoring, feat/ml-preprocessing, feat/model-training, feat/database-integration, feat/ml-inference, feat/frontend-api-integration and feat/shap-integration.

Protect main with required PRs, one approval, resolved conversations and checks, and prevent force pushes/deletion where your plan supports private-repository rules. If enforcement is unavailable, use a documented team agreement. Do not claim rules are configured. Squash merging combines a PR into one commit. Afterwards switch to main and pull --ff-only. A local feature branch may not appear merged after squash; compare changes before deleting it. Avoid blindly forcing branch deletion.

Useful commands and effects: git log reads history; git diff compares changes; git fetch updates remote references without merging; git merge combines histories and can conflict; git stash temporarily stores tracked changes; git stash push -u also includes untracked files; git stash pop reapplies and can conflict. Inspect a stash before dropping it. git restore FILE discards unstaged edits to that file, so first save a copy or stash. git restore --staged FILE unstages while retaining working edits. git revert COMMIT creates a compensating commit and is safer for shared history than rewriting it. git merge --abort attempts to return to the pre-merge state; start merges clean so recovery is reliable.

Conflict example: two branches change the same response field. Git inserts <<<<<<<, ======= and >>>>>>> markers. Read both intentions, choose a coherent schema, update clients and tests, remove markers, stage only resolved files, run checks, then finish the merge. Do not choose one side blindly. If blocked, abort and discuss the contract.

Troubleshooting: 'origin already exists' means inspect instead of adding; authentication failures require account/access and credential checks; non-fast-forward means fetch and inspect new remote commits; divergent history requires a reviewed merge or rebase strategy, never blind force-push; uncommitted changes blocking switch should be committed on the correct branch or safely stashed; merge conflicts require semantic review. No data recovery is guaranteed after destructive commands.

Use Issues for bounded tasks with acceptance criteria and Projects columns To do, In progress, In review, Done. Proposed milestones: week 1 v0.1.0, week 3 v0.2.0 telemetry, week 5 v0.3.0 model, week 7 v0.4.0 database, week 9 v0.5.0 correlation/SHAP, week 11 v0.9.0 candidate, week 12 v1.0.0 capstone. These are targets, not results. A reviewed release may be tagged manually with `git tag -a v0.1.0 -m "Scaffold"`; pushing a tag is a separate action. Retrieve one with git fetch --tags then inspect with git show v0.1.0. To work from it, create a new branch rather than editing detached HEAD accidentally. GitHub Actions and Docker are future options, not configured now.

Resources: https://git-scm.com/book/en/v2 and https://docs.github.com/en/get-started/using-github/github-flow.
