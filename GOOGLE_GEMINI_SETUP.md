# 🎯 Como Configurar Google Gemini API (GRÁTIS!)

## 🎉 Por Que Google Gemini?

- ✅ **100% GRÁTIS** - Sem cartão de crédito
- ✅ **Limite generoso** - 60 requisições por minuto
- ✅ **Qualidade excelente** - Gemini Pro é muito bom
- ✅ **Fácil de obter** - 2 minutos para configurar
- ✅ **Sem custos ocultos** - Realmente grátis!

---

## 📝 Passo a Passo (2 minutos)

### 1. Obter a Chave API

1. **Acesse**: https://makersuite.google.com/app/apikey
2. **Faça login** com sua conta Google
3. **Clique** em "Create API Key"
4. **Escolha** um projeto (ou crie novo)
5. **Copie** a chave que aparece

**Formato da chave**: `AIzaSy...` (começa com AIzaSy)

### 2. Configurar no Projeto

1. **Abra** o arquivo `.env` na pasta do projeto
2. **Cole** sua chave:
   ```
   GOOGLE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```
3. **Salve** o arquivo

### 3. Instalar Dependência

```powershell
& "C:\Program Files\nodejs\npm.cmd" install
```

### 4. Reiniciar Servidor

```powershell
# Feche o servidor atual (Ctrl+C)
# Inicie novamente:
& "C:\Program Files\nodejs\npm.cmd" run dev
```

Ou simplesmente execute: `INSTALAR_E_RODAR.bat`

---

## ✅ Testar

1. **Abra**: http://localhost:8080
2. **Digite** qualquer mensagem
3. **Veja** resposta real da AI!

---

## 🎯 Vantagens do Gemini

### vs OpenAI:
- ✅ **Grátis** (OpenAI cobra)
- ✅ **Sem cartão** (OpenAI pede)
- ✅ **Limite alto** (60/min vs 3/min no free tier)
- ✅ **Qualidade similar** ao GPT-3.5

### vs Demo Mode:
- ✅ **Respostas reais** de AI
- ✅ **Mais impressionante** para juízes
- ✅ **Funcionalidade completa**
- ✅ **Ainda grátis!**

---

## 📊 Limites (Tier Gratuito)

| Recurso | Limite |
|---------|--------|
| Requisições/minuto | 60 |
| Requisições/dia | 1,500 |
| Tokens/minuto | 32,000 |
| Custo | **$0** |

**Suficiente para:**
- ✅ Desenvolvimento completo
- ✅ Demo no hackathon
- ✅ Testes extensivos
- ✅ Apresentação aos juízes

---

## 🔒 Segurança

### ✅ Boas Práticas:
- Manter chave no arquivo `.env`
- Não fazer commit do `.env`
- Não compartilhar em screenshots
- Não incluir em vídeos

### ⚠️ Se Expor a Chave:
1. Acesse: https://makersuite.google.com/app/apikey
2. Delete a chave antiga
3. Crie nova chave
4. Atualize no `.env`

---

## 🎬 Para o Hackathon

### Antes de Gravar Vídeo:
1. ✅ Configure chave do Google
2. ✅ Teste todas as features
3. ✅ Verifique que respostas são reais
4. ✅ Não mostre a chave na tela!

### Antes de Deploy:
1. ✅ Configure chave no Vercel
2. ✅ Não inclua `.env` no Git
3. ✅ Use variáveis de ambiente

---

## 🐛 Troubleshooting

### "API_KEY_INVALID"
- Verifique se copiou a chave completa
- Chave deve começar com `AIzaSy`
- Sem espaços antes ou depois

### "Quota exceeded"
- Aguarde 1 minuto
- Limite é 60 requisições/minuto
- Ou crie nova chave

### Ainda mostra demo mode
- Reinicie o servidor
- Verifique se arquivo é `.env` (não `.env.txt`)
- Verifique se está na pasta raiz

---

## 💡 Dicas Pro

### Múltiplas Chaves:
Crie várias chaves para diferentes ambientes:
- Uma para desenvolvimento
- Uma para produção
- Uma para testes

### Monitoramento:
Veja uso em: https://makersuite.google.com/app/apikey

### Renovação:
Chaves não expiram, mas você pode criar novas quando quiser!

---

## 🎯 Comparação Final

| Aspecto | OpenAI | Google Gemini | Demo Mode |
|---------|--------|---------------|-----------|
| Custo | $5+ | **Grátis** | Grátis |
| Cartão | Sim | **Não** | Não |
| Qualidade | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ |
| Limite | 3/min | **60/min** | Ilimitado |
| Setup | 10 min | **2 min** | 0 min |
| **Recomendado** | ❌ | ✅✅✅ | ⭐ |

---

## ⚡ Ação Imediata

1. **Acesse**: https://makersuite.google.com/app/apikey
2. **Crie** chave API
3. **Cole** no `.env`:
   ```
   GOOGLE_API_KEY=sua_chave_aqui
   ```
4. **Rode**: `npm install`
5. **Inicie**: `INSTALAR_E_RODAR.bat`
6. **Teste**: http://localhost:8080

---

## 🎊 Resultado

Com Google Gemini você terá:
- ✅ AI real funcionando
- ✅ Sem gastar nada
- ✅ Qualidade excelente
- ✅ Pronto para hackathon!

---

*"O Google trouxe os espíritos de volta à vida... gratuitamente!"* 👻🎯

**PRÓXIMO PASSO**: Obtenha sua chave em https://makersuite.google.com/app/apikey
