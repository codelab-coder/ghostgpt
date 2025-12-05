@echo off
echo ========================================
echo   GhostGPT - Instalacao e Inicializacao
echo ========================================
echo.

echo [1/3] Verificando Node.js...
node --version
if errorlevel 1 (
    echo ERRO: Node.js nao encontrado!
    echo Instale de: https://nodejs.org/
    pause
    exit /b 1
)
echo OK!
echo.

echo [2/3] Instalando dependencias...
echo Isso pode levar 1-2 minutos...
call npm install
if errorlevel 1 (
    echo ERRO na instalacao!
    pause
    exit /b 1
)
echo OK!
echo.

echo [3/3] Iniciando servidor de desenvolvimento...
echo.
echo ========================================
echo   Servidor iniciando...
echo   Aguarde "ready started server"
echo   Depois abra: http://localhost:3000
echo ========================================
echo.
call npm run dev
