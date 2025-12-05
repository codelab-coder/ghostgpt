@echo off
echo ========================================
echo Testando Chave API do Google Gemini
echo ========================================
echo.

node -e "const { GoogleGenerativeAI } = require('@google/generative-ai'); const genAI = new GoogleGenerativeAI('AIzaSyBlN_g5a9QsdLqWeU7m3LOT209O6MnSGIE'); async function test() { try { const model = genAI.getGenerativeModel({ model: 'gemini-pro' }); const result = await model.generateContent('Say hello in one sentence'); const response = result.response; console.log('SUCCESS:', response.text()); } catch (error) { console.error('ERROR:', error.message); } } test();"

echo.
echo ========================================
pause
