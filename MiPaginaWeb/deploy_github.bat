@echo off
REM Script para crear repo en GitHub y empujar el sitio (Windows)
REM Requiere: Git y GitHub CLI (gh) instalados y autenticados (gh auth login)

SETLOCAL ENABLEDELAYEDEXPANSION

REM Si se pasa argumento, úsalo como nombre de repo
IF "%1"=="" (
  set REPO_NAME=MiPaginaWeb
) ELSE (
  set REPO_NAME=%1
)

REM Usuario GitHub (cambiar si es necesario)
set GITHUB_USER=gonzalez98242-maker

cd /d "%~dp0"

echo Iniciando git en la carpeta: %CD%
git init
git add .
git commit -m "Sitio inicial" 2>nul || echo No hay cambios para commitear
git branch -M main

where gh >nul 2>&1
IF ERRORLEVEL 1 (
  echo ERROR: no se encontro la GitHub CLI (gh). Instala desde: https://cli.github.com/
  pause
  exit /b 1
)

echo Creando repositorio en GitHub: %GITHUB_USER%/%REPO_NAME%
gh repo create %GITHUB_USER%/%REPO_NAME% --public --source=. --remote=origin --push --confirm
IF ERRORLEVEL 1 (
  echo ERROR: fallo al crear o empujar el repositorio.
  pause
  exit /b 1
)

echo Repo creado y empujado correctamente.
echo Abre: https://%GITHUB_USER%.github.io/%REPO_NAME%/ (puede tardar unos minutos en desplegar)
pause
