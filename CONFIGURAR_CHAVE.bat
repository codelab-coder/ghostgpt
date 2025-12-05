@echo off
echo ========================================
echo    Configurar Chave OpenAI
echo ========================================
echo.

REM Verificar se .env ja existe
if exist ".env" (
    echo Arquivo .env ja existe!
    echo.
    choice /C SN /M "Deseja sobrescrever"
    if errorlevel 2 goto :end
    if errorlevel 1 goto :create
) else (
    goto :create
)

:create
echo.
echo Cole sua chave da OpenAI abaixo:
echo (Deve comecar com sk-proj- ou sk-)
echo.
set /p API_KEY="Chave: "

if "%API_KEY%"=="" (
    echo.
    echo ✗ Chave vazia! Tente novamente.
    pause
    exit /b 1
)

echo.
echo Criando arquivo .env...
echo OPENAI_API_KEY=%API_KEY%> .env
echo NEXT_PUBLIC_APP_URL=http://localhost:8080>> .env

echo.
echo ✓ Arquivo .env criado com sucesso!
echo.
echo Proximos passos:
echo 1. Reinicie o servidor (INSTALAR_E_RODAR.bat)
echo 2. Teste em http://localhost:8080
echo 3. Agora as respostas serao reais!
echo.

:end
pause
