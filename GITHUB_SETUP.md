# GitHub Setup Guide

## Steps to Push to GitHub

### 1. Create a New Repository on GitHub
1. Go to [GitHub](https://github.com) and log in
2. Click the "+" icon in the top right and select "New repository"
3. Name your repository (e.g., "medivault" or "medical-records-system")
4. Choose visibility (Public or Private)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### 2. Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add the remote repository (replace YOUR_USERNAME and YOUR_REPO with your actual values)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Verify the remote was added
git remote -v

# Push your code to GitHub
git branch -M main
git push -u origin main
```

### 3. Alternative: Using SSH (Recommended for frequent pushes)

If you have SSH keys set up:

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

## Important Notes

### Before Pushing:
✅ The `.env` file is already excluded via `.gitignore`
✅ `node_modules` folders are excluded
✅ A `.env.example` file has been created for reference

### After Pushing:
1. Update the repository description on GitHub
2. Add topics/tags (e.g., "healthcare", "medical-records", "react", "nodejs", "mongodb")
3. Consider adding a LICENSE file if you want to specify usage terms
4. Update the README with your actual GitHub repository URL

## Updating Your Repository

After making changes:

```bash
# Check what files have changed
git status

# Add all changes
git add .

# Commit with a descriptive message
git commit -m "Description of your changes"

# Push to GitHub
git push
```

## Common Git Commands

```bash
# View commit history
git log --oneline

# Create a new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Pull latest changes from GitHub
git pull

# View differences
git diff
```

## Troubleshooting

### If you get authentication errors:
- For HTTPS: You may need to use a Personal Access Token instead of your password
  - Go to GitHub Settings → Developer settings → Personal access tokens
  - Generate a new token with "repo" permissions
  - Use this token as your password when pushing

### If you need to change the remote URL:
```bash
git remote set-url origin NEW_URL
```

### If you accidentally committed sensitive data:
```bash
# Remove file from git but keep it locally
git rm --cached path/to/file

# Commit the removal
git commit -m "Remove sensitive file"

# Push changes
git push
```

## Repository Recommendations

### Add a License
Consider adding a license file (MIT, Apache 2.0, GPL, etc.) to specify how others can use your code.

### Add GitHub Actions (Optional)
You can set up CI/CD workflows to automatically test your code on push.

### Enable GitHub Pages (Optional)
If you want to host documentation or a demo site.

### Add Contributing Guidelines
Create a `CONTRIBUTING.md` file if you want others to contribute.

## Security Reminders

⚠️ **NEVER commit:**
- `.env` files with real credentials
- API keys or secrets
- Database passwords
- Private keys or certificates

✅ **ALWAYS:**
- Use `.env.example` for documentation
- Keep `.gitignore` updated
- Review changes before committing (`git diff`)
- Use meaningful commit messages
