# 🔧 Corrigir Erro do npm no PowerShell

## ❌ Erro Atual

```
A variável '$LASTEXITCODE' não pode ser recuperada porque ainda não foi definida.
```

## 🎯 Causa

Esse é um bug conhecido do npm.ps1 no PowerShell. O script do npm tem um problema com a variável `$LASTEXITCODE`.

## ✅ SOLUÇÕES (Escolha Uma)

### Solução 1: Usar o Script Batch (MAIS FÁCIL)

Criei um arquivo `iniciar.bat` que faz tudo automaticamente!

**Como usar**:
1. No Explorer, navegue até a pasta do projeto
2. Dê duplo-clique em **`iniciar.bat`**
3. Aguarde a instalação e inicialização
4. Quando ver "ready started server", abra http://localhost:3000

**Ou no terminal**:
```powershell
.\iniciar.bat
```

### Solução 2: Usar CMD em vez de PowerShell

1. **Abra o CMD** (não PowerShell)
   - Pressione Win+R
   - Digite: `cmd`
   - Enter

2. **Navegue até o projeto**:
   ```cmd
   cd C:\Users\dinha\OneDrive\Documentos\ghostgpt
   ```

3. **Instale dependências**:
   ```cmd
   npm install
   ```

4. **Inicie o servidor**:
   ```cmd
   npm run dev
   ```

### Solução 3: Corrigir o PowerShell

Execute este comando para inicializar a variável:

```powershell
$global:LASTEXITCODE = 0
npm install
```

### Solução 4: Usar npm.cmd Diretamente

```powershell
npm.cmd install
npm.cmd run dev
```

### Solução 5: Usar o Terminal Integrado do VS Code

1. No VS Code, abra o terminal (Ctrl+`)
2. Clique na seta para baixo ao lado do "+"
3. Selecione **"Command Prompt"** (não PowerShell)
4. No CMD que abrir:
   ```cmd
   npm install
   npm run dev
   ```

## 🚀 Recomendação

**Use o `iniciar.bat`** - é o mais simples!

Apenas dê duplo-clique no arquivo `iniciar.bat` na pasta do projeto.

## 📋 O Que o iniciar.bat Faz

1. ✅ Verifica se Node.js está instalado
2. ✅ Instala todas as dependências (`npm install`)
3. ✅ Inicia o servidor (`npm run dev`)
4. ✅ Mostra instruções para abrir o navegador

## 🎊 Quando Funcionar

Você verá no terminal:
```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
✓ Ready in 2.3s
```

Então abra: **http://localhost:3000**

## 🐛 Se Ainda Tiver Problemas

### iniciar.bat não funciona?

Tente rodar manualmente no CMD:
```cmd
cd C:\Users\dinha\OneDrive\Documentos\ghostgpt
npm install
npm run dev
```

### "npm não é reconhecido"?

Reinicie o computador para recarregar as variáveis de ambiente.

### Porta 3000 ocupada?

```cmd
npm run dev -- -p 3001
```

Depois abra: http://localhost:3001

## 💡 Por Que Isso Acontece?

O PowerShell tem um script wrapper para npm (`npm.ps1`) que tem um bug com a variável `$LASTEXITCODE`. O CMD usa `npm.cmd` que funciona perfeitamente.

## 🎯 Próximos Passos

1. **Execute**: `iniciar.bat` (duplo-clique ou `.\iniciar.bat`)
2. **Aguarde**: "ready started server"
3. **Abra**: http://localhost:3000
4. **Veja**: GhostGPT funcionando! 👻

---

**Arquivo criado**: `iniciar.bat`  
**Como usar**: Duplo-clique no arquivo  
**Resultado**: Servidor iniciado automaticamente!

*"O PowerShell tem seus fantasmas... mas o CMD é mais confiável!"* 👻⚡
