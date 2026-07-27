# GitHub Actions: Cross-Account Repo Sync Guide

## 🎯 Purpose
Auto-sync a repository from one GitHub account (e.g., `AccountA/repo`) to another GitHub account (e.g., `AccountB/repo`) using GitHub Actions.

## 📋 Prerequisites
- GitHub account A (source) — where you push code
- GitHub account B (target) — where code gets synced
- Repository created in both accounts

---

## 🔧 Step-by-Step Setup

### Step 1: Create PAT (Personal Access Token) in Target Account

1. Go to `github.com/settings/tokens/new` (in **Account B**)
2. **Note:** `sync-from-source-account`
3. **Expiration:** 30 days (or No Expiration)
4. **Scopes (MUST select):**
   - ✅ `repo` (Full control of private repositories)
   - ✅ `workflow` (Update GitHub Action workflows) ← **IMPORTANT**
5. Click **Generate token**
6. **Copy the token immediately!**

### Step 2: Add Secret in Source Account's Repo

```bash
# Using gh CLI (logged into Account A)
printf 'YOUR_GENERATED_TOKEN' > /tmp/pat.txt
gh secret set REPO_SYNC_PAT --repo AccountA/repo-name < /tmp/pat.txt
```

Or manually:
1. Go to `github.com/AccountA/repo-name/settings/secrets/actions`
2. Click **"New repository secret"**
3. **Name:** `REPO_SYNC_PAT`
4. **Value:** Paste the token from Step 1

### Step 3: Create Workflow File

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
      - name: Push to Target Account
        env:
          PAT: ${{ secrets.REPO_SYNC_PAT }}
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: |
          git init /tmp/repo
          cd /tmp/repo
          git remote add origin \
            "https://x-access-token:${GH_TOKEN}@github.com/AccountA/repo-name.git"
          git fetch origin main
          git checkout -b main FETCH_HEAD
          git push --force \
            "https://AccountB:${PAT}@github.com/AccountB/repo-name.git" \
            main
```

### Step 4: Push & Verify

```bash
git add .github/workflows/sync-to-target.yml
git commit -m "Add auto-sync to Account B"
git push origin main
```

Then check: `github.com/AccountA/repo-name/actions` — workflow should run ✅

---

## ⚠️ Common Issues & Fixes

### Issue: 403 Error (Permission Denied)
```
fatal: unable to access '...': The requested URL returned error: 403
```
**Fix:** Make sure PAT has `workflow` scope (required for repos with `.github/workflows/` files).

### Issue: actions/checkout Credential Conflict
```yaml
# ❌ DON'T use actions/checkout before push
- uses: actions/checkout@v4  # ← This causes credential conflicts!
```
**Fix:** Use `git init` + `git fetch` approach (as shown in Step 3) — avoids `actions/checkout` credential pollution.

### Issue: No Such Device or Address
```
fatal: could not read Username for 'https://github.com': No such device or address
```
**Fix:** Always use `GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}` with `x-access-token` username for cloning.

---

## 📝 Quick Template (Copy-Paste Ready)

```yaml
name: Sync to [TARGET_ACCOUNT]

on:
  push:
    branches: [main]

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - name: Push to [TARGET_ACCOUNT]
        env:
          PAT: ${{ secrets.REPO_SYNC_PAT }}
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: |
          git init /tmp/repo
          cd /tmp/repo
          git remote add origin \
            "https://x-access-token:${GH_TOKEN}@github.com/[SOURCE_ACCOUNT]/[SOURCE_REPO].git"
          git fetch origin main
          git checkout -b main FETCH_HEAD
          git push --force \
            "https://[TARGET_ACCOUNT]:${PAT}@github.com/[TARGET_ACCOUNT]/[TARGET_REPO].git" \
            main
```

Replace:
- `[SOURCE_ACCOUNT]` — your source GitHub username
- `[SOURCE_REPO]` — your source repo name
- `[TARGET_ACCOUNT]` — your target GitHub username
- `[TARGET_REPO]` — your target repo name
- `REPO_SYNC_PAT` — secret name (can be anything)

---

## 🔄 How It Works

```
You push code to AccountA/repo
        │
        ▼
GitHub Actions triggers workflow
        │
        ▼
git init → git fetch (using GITHUB_TOKEN for auth)
        │
        ▼
git push --force (using PAT for auth)
        │
        ▼
AccountB/repo updated ✅
```
