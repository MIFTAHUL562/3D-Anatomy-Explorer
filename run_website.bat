@echo off
echo ========================================================
echo        3D HUMAN BODY EXPLORER - STARTUP SCRIPT
echo ========================================================
echo.
echo Bhai, thoda wait karo... packages install ho rahe hain (is mein 1-2 minute lag sakte hain)...
echo.
call npm install
echo.
echo Install complete! Ab website start ho rahi hai...
echo.
echo Ek browser window automatically open hogi (ya fir tum manually http://localhost:5173/ par ja sakte ho).
echo.
start http://localhost:5173/
call npm run dev
pause
