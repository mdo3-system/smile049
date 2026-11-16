@echo off
chcp 65001 > nul
cd /d "%~dp0"
echo ========================================================
echo   再進の家 SNS＆動画制作ポータル 起動ランチャー (Z840)
echo ========================================================
echo.
echo 【このPC(Z840)のブラウザから開く場合】
echo   http://localhost:5173/saishin/ads
echo.
echo 【同じWi-Fi内の別PC(Precision等)・スマホから開く場合】
echo   http://192.168.11.116:5173/saishin/ads
echo.
echo ========================================================
echo.
call npm.cmd run dev
pause

