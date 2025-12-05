# ✅ Edge Configurado para Porta 3000!

## 🎉 Configuração Atualizada

Adicionei configuração para **lançar o Edge** na porta correta (3000).

## 🚀 Opções de Debug Disponíveis

Agora você tem **3 configurações** no VS Code:

### 1. 🟢 Launch Edge (RECOMENDADO)
- Abre o Edge automaticamente
- URL: http://localhost:3000
- Melhor para desenvolvimento

### 2. 🔵 Launch Chrome
- Abre o Chrome automaticamente
- URL: http://localhost:3000
- Alternativa ao Edge

### 3. 🟡 Attach to Edge
- Conecta a uma instância do Edge já aberta
- Porta: 9222
- Para debug avançado

## 📋 Como Usar

### Passo 1: Instalar Node.js (se necessário)
```powershell
# Verificar se está instalado
node --version

# Se não estiver, baixe de:
# https://nodejs.org/
```

### Passo 2: Instalar Dependências
```powershell
npm install
```

### Passo 3: Iniciar o Servidor
```powershell
npm run dev
```

Aguarde ver:
```
✓ Ready in 2.3s
○ Local: http://localhost:3000
```

### Passo 4: Usar o Debugger

**Opção A: Menu de Debug**
1. Clique no ícone de "Run and Debug" (Ctrl+Shift+D)
2. Selecione **"Launch Edge"** no dropdown
3. Clique no botão verde de play ▶️

**Opção B: Atalho**
1. Pressione **F5**
2. Se perguntar, escolha **"Launch Edge"**

**Opção C: Abrir Manualmente**
1. Apenas abra http://localhost:3000 no Edge
2. Não precisa do debugger!

## 🎯 Configuração Atual

```json
{
  "name": "Launch Edge",
  "type": "msedge",
  "request": "launch",
  "url": "http://localhost:3000",  ← PORTA CORRETA!
  "webRoot": "${workspaceFolder}"
}
```

## ⚠️ Importante

**SEMPRE inicie o servidor ANTES de usar F5!**

```powershell
# 1. Primeiro isso (em um terminal):
npm run dev

# 2. Aguarde ver "Ready"

# 3. Depois pressione F5 no VS Code
```

## 🐛 Troubleshooting

### Edge não abre?
- Verifique se o Edge está instalado
- Tente usar "Launch Chrome" em vez disso
- Ou abra manualmente: http://localhost:3000

### Porta 3000 ocupada?
```powershell
# Use porta 3001
npm run dev -- -p 3001
```

Depois atualize `.vscode/launch.json`:
```json
"url": "http://localhost:3001"
```

### Node.js não instalado?
```powershell
node --version
```
Se der erro, instale de: https://nodejs.org/

### Servidor não inicia?
Verifique se há erros no terminal e me mostre.

## 📊 Resumo das Portas

| Configuração | Porta | URL |
|-------------|-------|-----|
| Launch Edge | 3000 | http://localhost:3000 |
| Launch Chrome | 3000 | http://localhost:3000 |
| Attach to Edge | 9222 | (debug port) |
| Next.js Dev | 3000 | http://localhost:3000 |

## 🎊 Quando Funcionar

**No Terminal:**
```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
```

**No Edge:**
- 👻 Fantasmas flutuantes
- 🎃 Interface escura
- 💬 Chat do GhostGPT
- 🎭 Três modos disponíveis

## 💡 Dica Pro

Para desenvolvimento normal, você não precisa do debugger:

1. **Terminal 1**: Rode `npm run dev`
2. **Edge**: Abra http://localhost:3000
3. **Edite código**: Mudanças aparecem automaticamente

Use F5 apenas quando precisar fazer debug com breakpoints!

## 🎯 Próximos Passos

1. ✅ Configuração do Edge está pronta
2. ⚠️ Instale Node.js (se necessário)
3. ⚠️ Rode `npm install`
4. ⚠️ Rode `npm run dev`
5. ✅ Pressione F5 ou abra http://localhost:3000

---

**Edge configurado**: ✅ Porta 3000  
**Próximo passo**: Instalar Node.js e rodar `npm run dev`  
**Atalho**: F5 → Selecione "Launch Edge"

*"O Edge está pronto para explorar o reino dos fantasmas na porta 3000!"* 🌐👻⚡
