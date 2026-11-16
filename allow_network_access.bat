@echo off
net session >nul 2>&1
if %errorlevel% neq 0 (
    powershell -Command "Start-Process '%~f0' -Verb RunAs"
    exit /b
)

cd /d "%~dp0"
echo [1/2] Changing Network Category to Private...
powershell -Command "Get-NetConnectionProfile | Set-NetConnectionProfile -NetworkCategory Private -ErrorAction SilentlyContinue"

echo [2/2] Opening Port 5173 on Firewall...
netsh advfirewall firewall delete rule name="Vite-5173" >nul 2>&1
netsh advfirewall firewall add rule name="Vite-5173" dir=in action=allow protocol=TCP localport=5173 profile=any

echo.
echo ========================================================
echo   SUCCESS! Network is set to Private and Port 5173 is open.
echo   URL: http://192.168.11.116:5173/saishin/ads
echo ========================================================
echo.
pause
