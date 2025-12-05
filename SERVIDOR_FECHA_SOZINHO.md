# 🐛 Servidor Fecha Sozinho - Soluções

## 🎯 Problema

O servidor inicia mas fecha imediatamente, sem ficar rodando.

## 🔍 Causas Possíveis

1. **Erro de compilação** (TypeScript/JavaScript)
2. **Dependências faltando ou corrompidas**
3. **Porta já em uso**
4. **Erro no Next.js**
5. **Problema com Node.js**

---

## ✅ SOLUÇÕES (Tente em Ordem)

### Solução 1: Ver os Erros (IMPORTANTE!)

Execute o script de debug:

1. **Duplo clique** em: `DEBUG_SERVIDOR.bat`
2. **Leia os erros** que aparecem
3. **Copie a mensagem de erro** e me mostre

Isso vai mostrar **exatamente** o que está errado!

---

### Solução 2: Reinstalar Dependências

Às vezes as dependências ficam corrompidas:

```powershell
# Deletar node_modules
Remove-Item -Recurse -Force node_modules

# Deletar package-lock.json
Remove-Item package-lock.json

# Reinstalar tudo
& "C:\Program Files\nodejs\npm.cmd" install

# Tentar novamente
& "C:\Program Files\nodejs\npm.cmd" run dev
```

Ou use este script batch:

<function_calls>
<invoke name="fsWrite">
<parameter name="path">REINSTALAR_DEPENDENCIAS.batoff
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
    echo Agora execute: INSTALAR_E_RODAR.bat
) else (
    echo.
    echo ✗ Erro ao instalar dependencias
    echo Veja os erros acima
)

echo.
pause
