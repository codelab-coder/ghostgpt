@echo off
echo ========================================
echo    Instalar Google Gemini API
echo ========================================
echo.

echo [1/2] Instalando dependencia do Google Gemini...
echo.

"C:\Program Files\nodejs\npm.cmd" install @google/generative-ai

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ✗ Erro ao instalar dependencia
    pause
    exit /b 1
)

echo.
echo ✓ Dependencia instalada com sucesso!
echo.

echo [2/2] Configurando chave API...
echo.
echo Para obter sua chave GRATUITA:
echo 1. Acesse: https://makersuite.google.com/app/apikey
echo 2. Faca login com Google
echo 3. Clique em "Create API Key"
echo 4. Copie a chave
echo.

set /p API_KEY="Cole sua chave do Google aqui: "

if "%API_KEY%"=="" (
    echo.
    echo ✗ Chave vazia! Execute novamente quando tiver a chave.
    pause
    exit /b 1
)

echo.
echo Criando arquivo .env...
echo GOOGLE_API_KEY=%API_KEY%> .env
echo NEXT_PUBLIC_APP_URL=http://localhost:8080>> .env

echo.
echo ✓ Configuracao completa!
echo.
echo ========================================
echo  Proximos passos:
echo ========================================
echo 1. Execute: INSTALAR_E_RODAR.bat
echo 2. Abra: http://localhost:8080
echo 3. Teste o GhostGPT com AI real!
echo.
pause
