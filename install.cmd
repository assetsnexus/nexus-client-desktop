@echo off
REM Build and install/update the Nexus desktop app for this OS.
REM Thin wrapper around scripts\install.mjs (Windows).
node "%~dp0scripts\install.mjs" %*
