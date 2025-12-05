@echo off
echo ========================================
echo    GhostGPT - Debug do Servidor
echo ========================================
echo.

echo [1/3] Verificando Node.js...
if exist "C:\Program Files\nodejs\node.exe" (
    echo ✓ Node.js encontrado!
    "C:\Program Files\nodejs\node.exe" --version
) else (
    echo ✗ Node.js NAO encontrado
    pause
    exit /b 1
)

echo.
echo [2/3] Verificando dependencias...
if exist "node_modules" (
    echo ✓ node_modules existe
) else (
    echo ✗ node_modules NAO existe
    echo Instalando dependencias...
    "C:\Program Files\nodejs\npm.cmd" install
)

echo.
echo [3/3] Tentando iniciar servidor com logs detalhados...
echo.
echo ========================================
echo  AGUARDE - Verificando erros...
echo ========================================
echo.

"C:\Program Files\nodejs\npm.cmd" run dev

echo.
echo ========================================
echo  O servidor parou!
echo  Veja os erros acima.
echo ========================================
echo.
pause
