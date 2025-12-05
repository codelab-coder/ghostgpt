# 🚀 Como Iniciar o Servidor GhostGPT

## ⚠️ Problema Atual

O navegador não conecta porque o **servidor não está rodando**.

É como tentar abrir uma loja que está fechada! 🏪

---

## ✅ SOLUÇÃO: Iniciar o Servidor

Você tem **3 métodos** para iniciar:

### 🥇 Método 1: Script Batch (Mais Fácil)

1. **Localize o arquivo**: `INSTALAR_E_RODAR.bat`
2. **Duplo clique** nele
3. **Aguarde** a janela abrir e ver:
   ```
   ✓ Ready in 2.3s
   - Local: http://localhost:8080
   ```
4. **NÃO FECHE** essa janela!
5. **Abra o Chrome**: http://localhost:8080

### 🥈 Método 2: PowerShell Manual

1. **Abra PowerShell** (ou terminal do VS Code)
2. **Navegue** até o projeto:
   ```powershell
   cd C:\Users\dinha\OneDrive\Documentos\ghostgpt
   ```
3. **Execute**:
   ```powershell
   & "C:\Program Files\nodejs\npm.cmd" run dev
   ```
4. **Aguarde** ver:
   ```
   ✓ Ready in 2.3s
   - Local: http://localhost:8080
   ```
5. **NÃO FECHE** o PowerShell!
6. **Abra o Chrome**: http://localhost:8080

### 🥉 Método 3: Terminal do VS Code

1. **No VS Code**, pressione **Ctrl+`** (abre terminal)
2. **Se o terminal não reconhecer `npm`**:
   - Feche o VS Code
   - Abra novamente
   - Tente novamente
3. **Execute**:
   ```powershell
   npm run dev
   ```
4. **Aguarde** ver:
   ```
   ✓ Ready in 2.3s
   - Local: http://localhost:8080
   ```
5. **Deixe o terminal aberto**!
6. **Abra o Chrome**: http://localhost:8080

---

## 📊 Fluxo Correto

```
1. Iniciar servidor (npm run dev)
   ↓
2. Aguardar "Ready in X.Xs"
   ↓
3. Ver "Local: http://localhost:8080"
   ↓
4. DEIXAR O TERMINAL ABERTO
   ↓
5. Abrir Chrome em localhost:8080
   ↓
6. Ver GhostGPT funcionando! 👻
```

---

## ⚠️ IMPORTANTE: Não Feche o Terminal!

Enquanto o servidor estiver rodando:
- ✅ **DEIXE** o terminal/janela aberta
- ✅ **DEIXE** rodando em segundo plano
- ❌ **NÃO FECHE** a janela
- ❌ **NÃO PRESSIONE** Ctrl+C

Se fechar, o servidor para e o navegador não conecta!

---

## 🎯 O Que Você Deve Ver

### No Terminal (Servidor Rodando):
```
> ghostgpt@1.0.0 dev
> next dev -p 8080

▲ Next.js 14.0.4
- Local:        http://localhost:8080
- ready started server on 0.0.0.0:8080
- event compiled client and server successfully
✓ Ready in 2.3s
```

### No Chrome (http://localhost:8080):
- 👻 Fantasmas flutuantes no header
- 🎃 Interface escura com tema ghost
- 💬 Chat interface
- 🎭 Três modos: Ghost, Possession, Fusion

---

## 🐛 Troubleshooting

### "npm não é reconhecido"
**Solução**: Use o caminho completo:
```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev
```

### "Porta 8080 já está em uso"
**Solução 1**: Feche outros programas usando porta 8080

**Solução 2**: Use outra porta:
```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev -- -p 8081
```
Depois abra: http://localhost:8081

### "Cannot find module"
**Solução**: Reinstale dependências:
```powershell
& "C:\Program Files\nodejs\npm.cmd" install
& "C:\Program Files\nodejs\npm.cmd" run dev
```

### Servidor inicia mas navegador não conecta
1. Verifique se viu "Ready in X.Xs"
2. Confirme a URL: http://localhost:8080
3. Tente outro navegador
4. Verifique firewall/antivírus

---

## 💡 Dica: Duas Janelas

Para melhor experiência:

**Janela 1 (Terminal)**:
- Rode `npm run dev`
- Deixe aberta
- Veja logs do servidor

**Janela 2 (Chrome)**:
- Abra http://localhost:8080
- Use o GhostGPT
- Teste os três modos

---

## 🎬 Passo a Passo Visual

### Passo 1: Abrir Terminal
```
Windows + R → digite "powershell" → Enter
```

### Passo 2: Ir para o Projeto
```powershell
cd C:\Users\dinha\OneDrive\Documentos\ghostgpt
```

### Passo 3: Iniciar Servidor
```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev
```

### Passo 4: Aguardar Mensagem
```
✓ Ready in 2.3s  ← AGUARDE ISSO!
```

### Passo 5: Abrir Chrome
```
Chrome → http://localhost:8080
```

### Passo 6: Ver GhostGPT
```
👻 Interface carregada!
```

---

## 📋 Checklist

Antes de abrir o Chrome:

- [ ] Terminal aberto
- [ ] Comando `npm run dev` executado
- [ ] Viu mensagem "Ready in X.Xs"
- [ ] Viu "Local: http://localhost:8080"
- [ ] Terminal ainda está aberto (não fechou!)
- [ ] Agora pode abrir Chrome

---

## ⚡ AÇÃO IMEDIATA

**AGORA MESMO**:

1. **Duplo clique** em: `INSTALAR_E_RODAR.bat`

   OU

2. **Abra PowerShell** e execute:
   ```powershell
   cd C:\Users\dinha\OneDrive\Documentos\ghostgpt
   & "C:\Program Files\nodejs\npm.cmd" run dev
   ```

3. **Aguarde** ver "Ready"

4. **Abra Chrome**: http://localhost:8080

---

## 🎊 Quando Funcionar

Você verá no Chrome:

**GhostGPT Interface:**
- Header com "GhostGPT" e fantasmas flutuando
- Fundo escuro (#0a0a0f)
- Sidebar com 3 modos
- Chat interface no centro
- Cores roxas e verdes brilhantes

**Teste os Modos:**
- **Ghost Mode**: Chat normal com tema fantasma
- **Possession Mode**: Transforma texto em prosa assustadora
- **Haunted Fusion**: Mescla dois arquivos

---

*"O servidor é a porta de entrada para o reino dos fantasmas... sem ele, a porta permanece fechada!"* 👻⚡

**PRÓXIMO PASSO**: Execute `INSTALAR_E_RODAR.bat` AGORA!
