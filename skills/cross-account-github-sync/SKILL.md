---
name: cross-account-github-sync
description: Set up GitHub Actions to auto-sync a repo from one GitHub account to another. Use when the user wants to mirror/push/sync a repository across GitHub accounts, e.g., personal → professional, or main → portfolio account.
---

# Cross-Account GitHub Repo Sync

Set up GitHub Actions to automatically sync a repository from one GitHub account to another.

## 🧩 What This Does

Creates a GitHub Actions workflow that triggers on every push to the `main` branch of the source repo and pushes all changes to a target repo in a different GitHub account.

## ✅ Prerequisites

- Source repo exists (Account A)
- Target repo exists (Account B) — create it via browser or API
- `gh` CLI authenticated to Account A
- Browser access to Account B (for PAT creation)

## 📋 Steps

### 1. Create PAT in Target Account (Account B)

Open browser and navigate to:
```
https://github.com/settings/tokens/new
```

Fill the form:
- **Note:** `sync-from-<SOURCE_ACCOUNT>`
- **Scopes:** `repo` + `workflow` (both required)
- Click **Generate token**
- **Capture the token value** — this is the only time you'll see it

### 2. Add Secret to Source Repo (Account A)

Using `gh` CLI (logged into Account A):

```bash
printf 'THE_GENERATED_TOKEN' > /tmp/pat.txt
gh secret set REPO_SYNC_PAT --repo AccountA/repo-name < /tmp/pat.txt
rm /tmp/pat.txt
```

### 3. Create Workflow File

Create `.github/workflows/sync-to-target.yml`:

```yaml
name: Sync to Target Account

on:
  push:
    branches: [main]

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - name: Push to Target
        env:
          PAT: \${{ secrets.REPO_SYNC_PAT }}
          GH_TOKEN: \${{ secrets.GITHUB_TOKEN }}
        run: |
          git init /tmp/repo
          cd /tmp/repo
          git remote add origin \
            "https://x-access-token:\${GH_TOKEN}@github.com/AccountA/repo-name.git"
          git fetch origin main
          git checkout -b main FETCH_HEAD
          git push --force \
            "https://AccountB:\${PAT}@github.com/AccountB/repo-name.git" \
            main
```

### 4. Commit & Push

```bash
git add .github/workflows/sync-to-target.yml
git commit -m "Add auto-sync to Account B"
git push origin main
```

### 5. Verify

Check: `github.com/AccountA/repo-name/actions` — the workflow should run and succeed.

## ⚠️ Known Issues

| Problem | Cause | Fix |
|---------|-------|-----|
| `403` error | PAT missing `workflow` scope | Recreate PAT with `workflow` scope |
| Credential conflict | Using `actions/checkout` before push | Use `git init` + `git fetch` approach instead |
| `No such device` | Missing auth for git operations | Set `GH_TOKEN: \${{ secrets.GITHUB_TOKEN }}` in env |

## 📝 Template

Replace the placeholders in the workflow file:

| Placeholder | Description |
|------------|-------------|
| `AccountA` | Source GitHub username |
| `repo-name` | Source repo name |
| `AccountB` | Target GitHub username |
| `REPO_SYNC_PAT` | Secret name for the PAT |

## 🧹 Cleanup

After setup, close browser tabs and remove temp files:

```bash
rm -f /tmp/pat.txt
```
