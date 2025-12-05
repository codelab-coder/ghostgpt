@echo off
echo ========================================
echo GhostGPT - Iniciando Servidor
echo ========================================
echo.

cd /d "%~dp0"

echo [1/2] Verificando Node.js...
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERRO: Node.js nao encontrado!
    echo Instale Node.js primeiro.
    pause
    exit /b 1
)
echo OK - Node.js encontrado

echo.
echo [2/2] Iniciando servidor na porta 8080...
echo Pressione Ctrl+C para parar
echo.
echo ========================================
echo Servidor rodando em http://localhost:8080
echo ========================================
echo.

npm run dev

pause
