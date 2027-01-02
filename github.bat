@echo off
setlocal enabledelayedexpansion
title Leadtools (Tools Website) - 1-Click Push to GitHub

cd /d "%~dp0"

color 0B
echo ==============================================================
echo        Leadtools (TOOLS WEBSITE) - 1-CLICK GIT DIRECT PUSH
echo ==============================================================
echo   Author / Lead Contributor : Muhammad Daniyal (@daniyal44)
echo   Repository                : https://github.com/daniyal44/Tools_wesbite
echo   Architecture              : Next.js 16 + 206 In-Browser Tools
echo ==============================================================
echo.

:: 1. Non-interactive Git environment
set "GIT_EDITOR=true"
set "GIT_MERGE_AUTOEDIT=no"

:: 2. Git identity
git config user.name "daniyal44"
git config user.email "m.daniyalkhan490@gmail.com"

:: 3. Verify Git
where git >nul 2>nul
if errorlevel 1 (
    color 0C
    echo [ERROR] Git is not installed or not in system PATH.
    echo.
    pause
    exit /b 1
)

:: 4. Verify repository
git rev-parse --is-inside-work-tree >nul 2>nul
if errorlevel 1 (
    color 0C
    echo [ERROR] Current folder is not a Git repository.
    echo.
    pause
    exit /b 1
)

:: 5. Remove stale lock files if any exist
if exist ".git\index.lock" del /f /q ".git\index.lock" >nul 2>nul
if exist ".git\HEAD.lock" del /f /q ".git\HEAD.lock" >nul 2>nul
if exist ".git\refs\heads\main.lock" del /f /q ".git\refs\heads\main.lock" >nul 2>nul
if exist ".git\refs\remotes\origin\main.lock" del /f /q ".git\refs\remotes\origin\main.lock" >nul 2>nul
if exist ".git\config.lock" del /f /q ".git\config.lock" >nul 2>nul

:: 6. Recover from an interrupted rebase or merge
if exist ".git\rebase-merge" (
    echo [!] Incomplete rebase detected. Recovering...
    git rebase --continue >nul 2>&1
    if exist ".git\rebase-merge" git rebase --abort >nul 2>&1
)
if exist ".git\rebase-apply" (
    echo [!] Incomplete rebase-apply detected. Recovering...
    git rebase --continue >nul 2>&1
    if exist ".git\rebase-apply" git rebase --abort >nul 2>&1
)
if exist ".git\MERGE_HEAD" (
    echo [!] Incomplete merge detected. Finishing it if possible...
    git commit --no-edit >nul 2>&1
    if exist ".git\MERGE_HEAD" (
        echo [i] Merge still conflicted. Aborting and re-syncing...
        git merge --abort >nul 2>&1
    )
)

:: 7. Detect current active branch
set "CURRENT_BRANCH="
for /f "delims=" %%i in ('git branch --show-current 2^>nul') do set "CURRENT_BRANCH=%%i"
if not defined CURRENT_BRANCH (
    for /f "delims=" %%i in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "CURRENT_BRANCH=%%i"
)
if /i "%CURRENT_BRANCH%"=="HEAD" set "CURRENT_BRANCH=main"
if not defined CURRENT_BRANCH set "CURRENT_BRANCH=main"

git rev-parse --abbrev-ref HEAD 2>nul | findstr /i /c:"^HEAD$" >nul
if not errorlevel 1 (
    echo [i] HEAD was detached. Switching back to %CURRENT_BRANCH%...
    git checkout %CURRENT_BRANCH% >nul 2>&1
)

echo [i] Pushing as Author : Muhammad Daniyal (daniyal44)
echo [i] Repository Path   : %CD%
echo [i] Target Branch     : %CURRENT_BRANCH%
echo.

:: 8. Fetch remote updates first
echo [1/4] Checking remote status (fetching origin/%CURRENT_BRANCH%)...
git fetch origin %CURRENT_BRANCH%
if errorlevel 1 (
    color 0C
    echo.
    echo [ERROR] Could not fetch from origin/%CURRENT_BRANCH%.
    echo Check your internet connection and GitHub access.
    goto :push_end
)

:: 9. Stage and commit local work
echo [2/4] Staging all files (git add -A)...
git add -A

echo [3/4] Checking for changes to commit...
git diff --staged --quiet
if errorlevel 1 (
    set "CUSTOM_MSG=%~1"
    if not defined CUSTOM_MSG set "CUSTOM_MSG=feat(update): push by Muhammad Daniyal on %DATE% at %TIME%"
    git commit --author="Muhammad Daniyal <m.daniyalkhan490@gmail.com>" -m "!CUSTOM_MSG!"
    if errorlevel 1 (
        color 0C
        echo.
        echo [ERROR] Commit failed. Resolve the issue above and run this script again.
        goto :push_end
    )
    echo [OK] Changes committed successfully.
) else (
    echo [i] No new local changes to commit.
)
echo.

:: 10. Sync with origin (fast-forward when behind, merge when diverged)
set /a SYNC_TRIES=0
set /a RESOLVE_TRIES=0

:sync_loop
set /a SYNC_TRIES+=1
if %SYNC_TRIES% GTR 3 goto sync_fail

git fetch origin %CURRENT_BRANCH% >nul 2>&1
if errorlevel 1 goto fetch_fail

set "BEHIND=0"
set "AHEAD=0"
for /f %%c in ('git rev-list --count HEAD..origin/%CURRENT_BRANCH% 2^>nul') do set "BEHIND=%%c"
for /f %%c in ('git rev-list --count origin/%CURRENT_BRANCH%..HEAD 2^>nul') do set "AHEAD=%%c"

if "%BEHIND%"=="0" goto try_push

if "%AHEAD%"=="0" (
    echo [i] Local branch is behind. Fast-forwarding to origin/%CURRENT_BRANCH%...
    git merge --ff-only origin/%CURRENT_BRANCH%
    if errorlevel 1 goto sync_fail
    goto try_push
)

echo [i] Diverged: local has %AHEAD% commit(s), remote has %BEHIND% newer. Merging origin/%CURRENT_BRANCH%...
git merge --no-edit origin/%CURRENT_BRANCH%
if errorlevel 1 goto resolve_merge_conflict
goto try_push

:: 11. Refresh generated docs, then push (re-sync and retry when rejected)
:try_push
if exist "scripts\generate-codebase-graph.mjs" (
    node scripts\generate-codebase-graph.mjs
    if errorlevel 0 (
        git add -A
        git diff --staged --quiet
        if errorlevel 1 (
            git commit -m "docs: regenerate codebase graph and metrics"
            echo [OK] Generated docs refreshed and committed.
        )
    ) else (
        echo [WARN] Graph generation failed. Pushing with the existing docs.
    )
)
git push -u origin %CURRENT_BRANCH%
if errorlevel 0 goto push_success
echo [!] Push was rejected. Re-syncing and retrying...
goto sync_loop

:: 12. Merge conflict: auto-resolve only generated files, otherwise stop safely
:resolve_merge_conflict
set /a RESOLVE_TRIES+=1
if %RESOLVE_TRIES% GTR 5 goto resolve_abort

echo [i] Merge conflict. Checking whether only generated files are affected...
git diff --name-only --diff-filter=U > "%TEMP%\tools_unmerged.txt"
set "UNMERGED_SIZE=0"
for %%f in ("%TEMP%\tools_unmerged.txt") do set "UNMERGED_SIZE=%%~zf"
if "%UNMERGED_SIZE%"=="0" goto resolve_abort

findstr /v /l /b /c:"README.md" /c:"ARCHITECTURE.md" /c:"docs/commit-activity-graph.svg" "%TEMP%\tools_unmerged.txt" >nul 2>&1
if errorlevel 1 goto resolve_generated
goto resolve_abort

:resolve_generated
echo [i] Only generated files conflict. Taking the remote versions and regenerating...
for /f "delims=" %%f in ('type "%TEMP%\tools_unmerged.txt"') do git checkout --theirs -- "%%f"
node scripts\generate-codebase-graph.mjs
if errorlevel 1 goto resolve_abort
git add -A
git commit --no-edit
if errorlevel 1 goto resolve_abort
goto try_push

:resolve_abort
git merge --abort >nul 2>&1
color 0C
echo.
echo ==============================================================
echo  [ERROR] Sync failed: a file that is not auto-generated has a conflict.
echo  Resolve it manually (edit the file, remove the conflict markers),
echo  then run this script again. Check with: git status
echo ==============================================================
goto :push_end

:sync_fail
color 0C
echo.
echo ==============================================================
echo  [ERROR] Could not sync with origin/%CURRENT_BRANCH% after several attempts.
echo  Check your connection and run this script again.
echo ==============================================================
goto :push_end

:fetch_fail
color 0C
echo.
echo [ERROR] Could not fetch from origin/%CURRENT_BRANCH%.
goto :push_end

:push_success
color 0A
echo.
echo ==============================================================
echo  [SUCCESS] Code successfully pushed to GitHub by Muhammad Daniyal!
echo  Repo: https://github.com/daniyal44/Tools_wesbite
echo ==============================================================
echo Commit SHA :
git rev-parse --short HEAD
goto :push_end

:push_end
echo.
pause