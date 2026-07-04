# PowerShell script to push MediVault to GitHub
# Usage: .\push-to-github.ps1 YOUR_GITHUB_USERNAME REPOSITORY_NAME

param(
    [Parameter(Mandatory=$true)]
    [string]$Username,
    
    [Parameter(Mandatory=$false)]
    [string]$RepoName = "medivault"
)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Pushing MediVault to GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$repoUrl = "https://github.com/$Username/$RepoName.git"

Write-Host "Repository URL: $repoUrl" -ForegroundColor Yellow
Write-Host ""

# Check if remote already exists
$remoteExists = git remote | Select-String -Pattern "origin"

if ($remoteExists) {
    Write-Host "Remote 'origin' already exists. Updating URL..." -ForegroundColor Yellow
    git remote set-url origin $repoUrl
} else {
    Write-Host "Adding remote 'origin'..." -ForegroundColor Green
    git remote add origin $repoUrl
}

Write-Host "Renaming branch to 'main'..." -ForegroundColor Green
git branch -M main

Write-Host "Pushing to GitHub..." -ForegroundColor Green
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "SUCCESS! Project pushed to GitHub!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "View your project at:" -ForegroundColor Cyan
    Write-Host "https://github.com/$Username/$RepoName" -ForegroundColor Yellow
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "ERROR: Failed to push to GitHub" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please make sure:" -ForegroundColor Yellow
    Write-Host "1. You created the repository on GitHub first" -ForegroundColor Yellow
    Write-Host "2. Your GitHub credentials are correct" -ForegroundColor Yellow
    Write-Host "3. You have permission to push to this repository" -ForegroundColor Yellow
    Write-Host ""
}
