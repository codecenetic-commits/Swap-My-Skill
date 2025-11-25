# Manual GitHub Push Instructions

Since we're experiencing authentication issues with automated pushing, here are manual steps to upload your project to GitHub:

## Prerequisites
1. Make sure you have a GitHub account
2. Create a Personal Access Token (PAT) with "repo" permissions

## Steps to Push Your Project Manually

### 1. Create a Personal Access Token
1. Go to GitHub.com and sign in
2. Click on your profile picture → Settings
3. Scroll down and click "Developer settings"
4. Click "Personal access tokens" → "Tokens (classic)"
5. Click "Generate new token" → "Generate new token (classic)"
6. Give it a name like "swapmyskill-project"
7. Select the "repo" scope (this gives full access to repositories)
8. Click "Generate token"
9. COPY the token immediately (you won't see it again)

### 2. Configure Git Authentication
Open PowerShell in your project directory and run:

```bash
cd e:\swapmyskill-project
git config --global credential.helper manager-core
```

### 3. Set Remote with Token
Replace YOUR_TOKEN_HERE with your actual token:

```bash
git remote set-url origin https://YOUR_TOKEN_HERE@github.com/codecenetic-commits/swapmyskill-project.git
```

### 4. Push to GitHub
```bash
git push origin main
```

If you get any prompts for username/password, use:
- Username: codecenetic-commits
- Password: YOUR_PERSONAL_ACCESS_TOKEN

### Alternative: Clone and Copy Files
If the above doesn't work:

1. Delete the current repository folder
2. Clone the empty repository:
   ```bash
   git clone https://github.com/codecenetic-commits/swapmyskill-project.git
   ```
3. Copy all files from your current project folder to the cloned folder
4. Commit and push:
   ```bash
   cd swapmyskill-project
   git add .
   git commit -m "Initial commit: Full project upload"
   git push origin main
   ```

### Troubleshooting
- If you get "Permission denied", double-check your token has "repo" permissions
- If you get "Authentication failed", make sure you're using the token correctly
- If the repository doesn't exist, create it on GitHub first

## Need Help?
If you continue to have issues, please share:
1. The exact error message you're getting
2. Whether you're using a personal account or organization account
3. Whether the repository was created under your personal account or an organization