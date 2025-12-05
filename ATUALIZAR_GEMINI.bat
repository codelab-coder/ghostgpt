@echo off
echo ========================================
echo GhostGPT - Atualizar Google Gemini API
echo ========================================
echo.

echo [1/3] Removendo node_modules antigo...
if exist node_modules (
    rmdir /s /q node_modules
    echo OK - node_modules removido
) else (
    echo OK - node_modules nao existe
)

echo.
echo [2/3] Removendo package-lock.json...
if exist package-lock.json (
    del package-lock.json
    echo OK - package-lock.json removido
) else (
    echo OK - package-lock.json nao existe
)

echo.
echo [3/3] Instalando dependencias atualizadas...
call npm install

echo.
echo ========================================
echo CONCLUIDO!
echo ========================================
echo.
echo Agora execute: npm run dev
echo Ou use: DEBUG_SERVIDOR.bat
echo.
pause
