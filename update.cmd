@echo off
REM Update the Nexus desktop app (alias for install.cmd — install and update
REM are the same operation).
node "%~dp0scripts\update.mjs" %*
