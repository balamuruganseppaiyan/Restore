Write-Host "====================================================" -ForegroundColor Cyan
Write-Host "Starting E-Commerce .NET 10 Web API inside WSL..." -ForegroundColor Green
Write-Host "URL: http://localhost:5000 / https://localhost:5001" -ForegroundColor Yellow
Write-Host "Hot reload is enabled!" -ForegroundColor Magenta
Write-Host "====================================================" -ForegroundColor Cyan
wsl.exe -d Ubuntu bash -c "cd /mnt/d/E-Commerse/API && dotnet watch run"
