@echo off
echo ========================================
echo GhostGPT - Limpeza e Reinicio
echo ========================================
echo.

cd /d "%~dp0"

echo [1/2] Removendo pasta .next corrompida...
if exist .next (
    rmdir /s /q .next
    echo OK - .next removido
) else (
    echo OK - .next nao existe
)

echo.
echo [2/2] Iniciando servidor limpo...
echo Pressione Ctrl+C para parar
echo.
echo ========================================
echo Servidor rodando em http://localhost:8080
echo ========================================
echo.

npm run dev

pause
