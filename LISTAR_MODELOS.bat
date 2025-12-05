@echo off
echo ========================================
echo Listando Modelos Disponiveis do Gemini
echo ========================================
echo.

node -e "const { GoogleGenerativeAI } = require('@google/generative-ai'); const genAI = new GoogleGenerativeAI('AIzaSyBlN_g5a9QsdLqWeU7m3LOT209O6MnSGIE'); async function test() { try { const models = await genAI.listModels(); console.log('Modelos disponiveis:'); models.forEach(model => { console.log('- ' + model.name); }); } catch (error) { console.error('ERROR:', error.message); } } test();"

echo.
echo ========================================
pause
