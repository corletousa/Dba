# 🚀 Guia Completo de Deploy - DBA Auto Repair

## 📋 Pré-requisitos

Antes de publicar o site, você precisa:

### 1. Criar Contas nas Plataformas

#### Resend (Email) - GRATUITO
1. Acesse: https://resend.com
2. Crie uma conta gratuita
3. Vá em "API Keys" e gere uma chave
4. Copie a chave (começa com `re_`)

#### Twilio (SMS) - GRATUITO PARA TESTE
1. Acesse: https://www.twilio.com
2. Crie uma conta gratuita (ganhe $15 de crédito)
3. No Console, copie:
   - Account SID
   - Auth Token
4. Em "Phone Numbers", adquira um número grátis

#### Stripe (Pagamento) - GRATUITO
1. Acesse: https://stripe.com
2. Crie uma conta
3. Em "Developers > API keys":
   - Copie "Publishable key" (pk_test_...)
   - Copie "Secret key" (sk_test_...)

### 2. Deploy no Vercel (Recomendado)

#### Método 1: Deploy Direto do v0
1. Clique no botão "Publish" no topo direito
2. Conecte sua conta Vercel
3. Escolha um nome para o projeto
4. Aguarde o deploy (2-3 minutos)
5. Configure as variáveis de ambiente (veja abaixo)

#### Método 2: Deploy via GitHub
1. Baixe o código como ZIP
2. Crie repositório no GitHub
3. Faça upload dos arquivos
4. Acesse https://vercel.com
5. Click "New Project"
6. Importe o repositório do GitHub
7. Configure as variáveis de ambiente
8. Click "Deploy"

### 3. Configurar Variáveis de Ambiente

No painel do Vercel:

1. Vá em "Settings > Environment Variables"
2. Adicione cada variável:

```
RESEND_API_KEY = re_sua_chave_aqui
TWILIO_ACCOUNT_SID = ACsua_sid_aqui
TWILIO_AUTH_TOKEN = seu_token_aqui
TWILIO_PHONE_NUMBER = +1seu_numero_twilio
STRIPE_SECRET_KEY = sk_test_sua_chave_aqui
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = pk_test_sua_chave_aqui
NEXT_PUBLIC_SITE_URL = https://seu-site.vercel.app
NEXT_PUBLIC_ADMIN_PHONE = +19788474792
NEXT_PUBLIC_ADMIN_EMAIL = Diegosalomao05@gmail.com
NEXT_PUBLIC_WHATSAPP_NUMBER = +19788474792
```

3. Clique "Save"
4. Faça "Redeploy" do projeto

## ✅ Checklist de Teste

Após o deploy, teste:

- [ ] Site carrega corretamente
- [ ] Login com Google/Apple funciona
- [ ] Serviços aparecem com preços corretos
- [ ] Carrinho adiciona/remove itens
- [ ] Calendário mostra horários verdes/vermelhos
- [ ] Formulário de agendamento valida campos
- [ ] Confirmação de agendamento aparece
- [ ] Email chega para cliente
- [ ] Email chega em Diegosalomao05@gmail.com
- [ ] SMS chega em +1 (978) 847-4792
- [ ] Mapa abre Google Maps com endereço correto
- [ ] WhatsApp abre conversa corretamente
- [ ] Painel admin (DBA/Sucesso) funciona
- [ ] Upload de imagens no admin funciona
- [ ] Site responsivo no celular

## 🔧 Ativar Integrações Reais

### Ativar Resend (Email)

```typescript
// Já está configurado em:
// app/api/notifications/email-customer/route.ts
// app/api/notifications/email-admin/route.ts

// Descomente as linhas marcadas com TODO
```

### Ativar Twilio (SMS)

```typescript
// Já está configurado em:
// app/api/notifications/sms/route.ts

// Descomente as linhas marcadas com TODO
```

### Ativar Stripe (Pagamento)

```typescript
// Instale o SDK do Stripe:
npm install stripe @stripe/stripe-js

// Já está preparado para integração
```

## 📱 Domínio Personalizado

Para usar seu próprio domínio:

1. No Vercel, vá em "Settings > Domains"
2. Adicione seu domínio (ex: dbaautorepair.com)
3. Configure DNS conforme instruções
4. Aguarde propagação (até 48h)

## 🚨 Troubleshooting

### Emails não chegam
- Verifique se RESEND_API_KEY está correta
- Confirme que o domínio está verificado no Resend
- Cheque pasta de spam

### SMS não chegam
- Verifique créditos do Twilio
- Confirme que o número está verificado
- Para produção, solicite aprovação do Twilio

### Site lento
- Imagens muito grandes? Otimize-as
- Use formato WebP para imagens
- Ative cache do Vercel

## 💰 Custos Estimados

- Hosting (Vercel): GRATUITO até 100GB bandwidth
- Email (Resend): GRATUITO até 3.000 emails/mês
- SMS (Twilio): $0.0075 por SMS (~$0.01)
- Stripe: 2.9% + $0.30 por transação
- Domínio: ~$12/ano

**Custo mensal estimado inicial: $0 - $50**

## 📞 Suporte

Em caso de dúvidas:
1. Documentação Vercel: https://vercel.com/docs
2. Documentação Resend: https://resend.com/docs
3. Documentação Twilio: https://www.twilio.com/docs
4. Documentação Stripe: https://stripe.com/docs

---

**Pronto! Seu site está no ar! 🎉**
