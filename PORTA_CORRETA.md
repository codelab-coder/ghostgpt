# ⚠️ Porta Errada! Use 3000, não 8080

## ❌ Problema

Você está tentando acessar: **http://localhost:8080/**

Mas o GhostGPT roda em: **http://localhost:3000/**

## ✅ Solução

### Porta Correta
Use: **http://localhost:3000**

## 🔍 Status Atual

**Node.js**: ❌ Não instalado  
**Servidor**: ❌ Não está rodando  
**Porta correta**: ✅ 3000 (não 8080)

## 📋 Passos para Funcionar

### 1. Instalar Node.js (PRIMEIRO)

**Baixe**: https://nodejs.org/

- Clique no botão **"LTS"**
- Execute o instalador
- Feche e reabra o PowerShell

### 2. Verificar Instalação

```powershell
node --version
npm --version
```

### 3. Instalar Dependências

```powershell
cd C:\Users\dinha\OneDrive\Documentos\ghostgpt
npm install
```

### 4. Iniciar Servidor

```powershell
npm run dev
```

Você verá:
```
▲ Next.js 14.0.4
- Local: http://localhost:3000  ← ESTA É A PORTA CORRETA!
```

### 5. Abrir no Navegador

**Use esta URL**: http://localhost:3000

**NÃO use**: http://localhost:8080

## 🎯 Portas Diferentes

### Porta 3000 (GhostGPT)
- ✅ Next.js usa porta 3000 por padrão
- ✅ É onde seu projeto vai rodar
- ✅ Use: http://localhost:3000

### Porta 8080 (Outro serviço)
- ❌ Não é o GhostGPT
- ❌ Pode ser outro servidor rodando
- ❌ Não use para este projeto

## 🔧 Se Porta 3000 Estiver Ocupada

Se você ver erro "porta 3000 já está em uso":

```powershell
# Use porta 3001
npm run dev -- -p 3001
```

Então acesse: http://localhost:3001

## 📊 Resumo Visual

```
ERRADO:
http://localhost:8080  ← Porta errada!

CERTO:
http://localhost:3000  ← Porta correta!
```

## ⚡ Ação Imediata

1. **Instale Node.js**: https://nodejs.org/
2. **Rode**: `npm install`
3. **Inicie**: `npm run dev`
4. **Acesse**: http://localhost:3000 (não 8080!)

## 🎊 Quando Funcionar

Você verá no terminal:
```
✓ Ready in 2.3s
○ Local: http://localhost:3000  ← COPIE ESTA URL!
```

E no navegador:
- 👻 Fantasmas flutuantes
- 🎃 Interface escura
- 💬 Chat do GhostGPT

---

**Porta correta**: http://localhost:3000  
**Instale primeiro**: https://nodejs.org/

*"O portal correto para o reino dos fantasmas é a porta 3000!"* 👻⚡
