@echo off
echo ========================================
echo    Verificacao do Node.js
echo ========================================
echo.

echo Verificando instalacao do Node.js...
echo.

REM Verificar pasta de instalacao
if exist "C:\Program Files\nodejs\" (
    echo ✓ Pasta do Node.js encontrada: C:\Program Files\nodejs\
    echo.
    dir "C:\Program Files\nodejs\" | findstr /i "node.exe npm"
) else (
    echo ✗ Pasta do Node.js NAO encontrada em C:\Program Files\nodejs\
    echo.
    echo O Node.js pode nao estar instalado ou estar em outro local.
)

echo.
echo ========================================
echo Tentando executar node.exe diretamente...
echo ========================================
echo.

if exist "C:\Program Files\nodejs\node.exe" (
    "C:\Program Files\nodejs\node.exe" --version
    echo.
    echo ✓ Node.js funciona!
) else (
    echo ✗ node.exe nao encontrado
)

echo.
echo ========================================
echo Tentando executar npm...
echo ========================================
echo.

if exist "C:\Program Files\nodejs\npm.cmd" (
    "C:\Program Files\nodejs\npm.cmd" --version
    echo.
    echo ✓ npm funciona!
) else (
    echo ✗ npm.cmd nao encontrado
)

echo.
echo ========================================
echo Verificando PATH do sistema...
echo ========================================
echo.

echo %PATH% | findstr /i "nodejs"
if %ERRORLEVEL% EQU 0 (
    echo ✓ Node.js esta no PATH
) else (
    echo ✗ Node.js NAO esta no PATH
    echo.
    echo SOLUCAO: Reinicie o computador para atualizar o PATH
)

echo.
echo ========================================
echo Resumo
echo ========================================
echo.
echo Se voce viu versoes do Node.js e npm acima,
echo entao esta instalado corretamente!
echo.
echo Proximo passo: Execute INSTALAR_E_RODAR.bat
echo.
pause
