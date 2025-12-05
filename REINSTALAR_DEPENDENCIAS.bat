@echo off
echo ========================================
echo    Reinstalando Dependencias
echo ========================================
echo.

echo [1/3] Removendo node_modules...
if exist "node_modules" (
    rmdir /s /q node_modules
    echo ✓ node_modules removido
) else (
    echo - node_modules nao existe
)

echo.
echo [2/3] Removendo package-lock.json...
if exist "package-lock.json" (
    del package-lock.json
    echo ✓ package-lock.json removido
) else (
    echo - package-lock.json nao existe
)

echo.
echo [3/3] Instalando dependencias...
echo (Isso pode levar 2-3 minutos)
echo.

"C:\Program Files\nodejs\npm.cmd" install

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✓ Dependencias instaladas com sucesso!
    echo.
    echo Agora execute: DEBUG_SERVIDOR.bat
) else (
    echo.
    echo ✗ Erro ao instalar dependencias
    echo Veja os erros acima
)

echo.
pause
