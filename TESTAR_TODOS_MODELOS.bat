@echo off
echo ========================================
echo Testando Todos os Modelos Gemini
echo ========================================
echo.
echo Chave: AIzaSyBlN_g5a9QsdLqWeU7m3LOT209O6MnSGIE
echo.

echo [1/3] Testando gemini-1.5-flash...
node -e "const { GoogleGenerativeAI } = require('@google/generative-ai'); const genAI = new GoogleGenerativeAI('AIzaSyBlN_g5a9QsdLqWeU7m3LOT209O6MnSGIE'); async function test() { try { const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }); const result = await model.generateContent('Say hello'); const response = result.response; console.log('SUCCESS gemini-1.5-flash:', response.text()); } catch (error) { console.log('FAILED gemini-1.5-flash:', error.message); } } test();"
echo.

echo [2/3] Testando gemini-1.5-flash-8b...
node -e "const { GoogleGenerativeAI } = require('@google/generative-ai'); const genAI = new GoogleGenerativeAI('AIzaSyBlN_g5a9QsdLqWeU7m3LOT209O6MnSGIE'); async function test() { try { const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-8b' }); const result = await model.generateContent('Say hello'); const response = result.response; console.log('SUCCESS gemini-1.5-flash-8b:', response.text()); } catch (error) { console.log('FAILED gemini-1.5-flash-8b:', error.message); } } test();"
echo.

echo [3/3] Testando gemini-1.5-pro...
node -e "const { GoogleGenerativeAI } = require('@google/generative-ai'); const genAI = new GoogleGenerativeAI('AIzaSyBlN_g5a9QsdLqWeU7m3LOT209O6MnSGIE'); async function test() { try { const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' }); const result = await model.generateContent('Say hello'); const response = result.response; console.log('SUCCESS gemini-1.5-pro:', response.text()); } catch (error) { console.log('FAILED gemini-1.5-pro:', error.message); } } test();"
echo.

echo ========================================
echo Teste Completo!
echo ========================================
pause
