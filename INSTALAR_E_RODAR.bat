@echo off
echo ========================================
echo    GhostGPT - Instalacao e Execucao
echo ========================================
echo.

REM Verificar se Node.js esta instalado
echo [1/4] Verificando Node.js...
if exist "C:\Program Files\nodejs\node.exe" (
    echo ✓ Node.js encontrado!
    "C:\Program Files\nodejs\node.exe" --version
) else (
    echo ✗ Node.js NAO encontrado em C:\Program Files\nodejs\
    echo.
    echo Por favor, instale Node.js de: https://nodejs.org/
    echo Escolha a versao LTS e execute o instalador.
    pause
    exit /b 1
)

echo.
echo [2/4] Verificando npm...
if exist "C:\Program Files\nodejs\npm.cmd" (
    echo ✓ npm encontrado!
) else (
    echo ✗ npm NAO encontrado
    pause
    exit /b 1
)

echo.
echo [3/4] Instalando dependencias...
echo (Isso pode levar 1-2 minutos)
echo.
"C:\Program Files\nodejs\npm.cmd" install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ✗ Erro ao instalar dependencias!
    echo Tente executar manualmente: npm install
    pause
    exit /b 1
)

echo.
echo ✓ Dependencias instaladas com sucesso!
echo.
echo [4/4] Iniciando servidor de desenvolvimento...
echo.
echo ========================================
echo  Servidor iniciando na porta 8080
echo  Abra: http://localhost:8080
echo  Pressione Ctrl+C para parar
echo ========================================
echo.

"C:\Program Files\nodejs\npm.cmd" run dev

pause
