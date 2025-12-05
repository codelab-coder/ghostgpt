# 🔧 Solução: Servidor Fecha Sozinho

## 🎯 Problema

O servidor Next.js inicia mas fecha imediatamente. Isso geralmente indica:
- ❌ Erro de compilação
- ❌ Dependências corrompidas
- ❌ Conflito de versões
- ❌ Arquivo com erro de sintaxe

## ✅ SOLUÇÕES (Tente na Ordem)

### 🥇 Solução 1: Ver os Erros

1. **Duplo clique** em: `DEBUG_SERVIDOR.bat`
2. **Leia os erros** que aparecem
3. **Copie a mensagem de erro** e me mostre

Este script mostra **por que** o servidor está fechando.

---

### 🥈 Solução 2: Reinstalar Dependências

Se houver erros de módulos ou dependências:

1. **Duplo clique** em: `REINSTALAR_DEPENDENCIAS.bat`
2. **Aguarde** a reinstalação (2-3 minutos)
3. **Depois execute**: `DEBUG_SERVIDOR.bat`

---

### 🥉 Solução 3: Verificar Erros Específicos

#### Erro: "Cannot find module"
```batch
REINSTALAR_DEPENDENCIAS.bat
```

#### Erro: "Port already in use"
Outro programa está usando porta 8080.

**Solução A**: Feche outros programas

**Solução B**: Use outra porta:
```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev -- -p 8081
```

#### Erro: "ENOENT" ou "File not found"
Arquivo faltando ou caminho errado.

**Solução**: Verifique se todos os arquivos existem:
- `app/page.tsx`
- `app/layout.tsx`
- `app/globals.css`

#### Erro: Syntax Error
Erro de código em algum arquivo.

**Solução**: Execute `DEBUG_SERVIDOR.bat` e veja qual arquivo tem erro.

---

## 🔍 Diagnóstico Passo a Passo

### Passo 1: Executar Debug
```
Duplo clique: DEBUG_SERVIDOR.bat
```

### Passo 2: Ler a Mensagem
Procure por:
- `Error:`
- `Failed to compile`
- `Module not found`
- `SyntaxError`

### Passo 3: Copiar o Erro
Copie a mensagem completa e me mostre.

---

## 📊 Erros Comuns e Soluções

| Erro | Causa | Solução |
|------|-------|---------|
| Cannot find module | Dependência faltando | REINSTALAR_DEPENDENCIAS.bat |
| Port in use | Porta ocupada | Usar porta 8081 |
| Syntax error | Erro de código | Ver qual arquivo no erro |
| ENOENT | Arquivo faltando | Verificar estrutura |
| Permission denied | Sem permissão | Executar como Admin |

---

## 🛠️ Scripts Criados

### 1. DEBUG_SERVIDOR.bat ⭐
- Mostra erros detalhados
- Não fecha automaticamente
- Use este PRIMEIRO!

### 2. REINSTALAR_DEPENDENCIAS.bat
- Remove node_modules
- Reinstala tudo limpo
- Use se houver erro de módulos

### 3. INSTALAR_E_RODAR.bat
- Script normal
- Use depois de corrigir erros

---

## 💡 Workflow de Diagnóstico

```
1. Execute: DEBUG_SERVIDOR.bat
   ↓
2. Leia o erro que aparece
   ↓
3a. Se erro de módulo → REINSTALAR_DEPENDENCIAS.bat
3b. Se erro de porta → Use porta 8081
3c. Se erro de sintaxe → Me mostre o erro
   ↓
4. Execute: DEBUG_SERVIDOR.bat novamente
   ↓
5. Se funcionar → Use INSTALAR_E_RODAR.bat
```

---

## 🎯 Ação Imediata

**AGORA MESMO**:

1. **Duplo clique** em: `DEBUG_SERVIDOR.bat`
2. **Aguarde** o erro aparecer
3. **Leia** a mensagem de erro
4. **Copie** e me mostre o erro

Assim posso te ajudar a corrigir especificamente!

---

## 📝 Exemplo de Erro

Se você ver algo como:
```
Error: Cannot find module 'next'
```

Então execute: `REINSTALAR_DEPENDENCIAS.bat`

Se você ver:
```
Error: Port 8080 is already in use
```

Então use porta 8081:
```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev -- -p 8081
```

---

## 🆘 Se Nada Funcionar

Me mostre:
1. A mensagem de erro completa do `DEBUG_SERVIDOR.bat`
2. Resultado de: `node --version`
3. Resultado de: `npm --version`

Com essas informações posso diagnosticar exatamente o problema!

---

*"Todo erro tem uma solução... vamos encontrar o que está assombrando seu servidor!"* 👻🔧

**PRÓXIMO PASSO**: Execute `DEBUG_SERVIDOR.bat` e me mostre o erro!
