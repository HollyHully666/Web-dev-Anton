@echo off
chcp 65001 >nul
cd /d "%~dp0"
if exist .git rmdir /s /q .git
git init
git remote add origin https://github.com/HollyHully666/Web-dev-Anton.git
git add .
git commit -m "Initial commit: Modern portfolio website with Next.js 14, TypeScript, Tailwind CSS and Framer Motion"
git branch -M main
git push -u origin main
pause
