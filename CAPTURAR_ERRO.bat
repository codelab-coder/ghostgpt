@echo off
echo Capturando erro do servidor...
echo.

cd /d "%~dp0"

echo Iniciando servidor e salvando log...
npm run dev > erro_servidor.log 2>&1

echo.
echo Erro capturado! Verifique o arquivo erro_servidor.log
echo.
type erro_servidor.log
echo.
pause
