@echo off
title E-Commerce .NET 10 API
echo ====================================================
echo Starting E-Commerce .NET 10 Web API inside WSL...
echo URL: http://localhost:5000 / https://localhost:5001
echo Hot reload is enabled!
echo ====================================================
wsl.exe -d Ubuntu bash -c "cd /mnt/d/E-Commerse/API && dotnet watch run"
pause
