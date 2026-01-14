# 🧪 Guia Completo de Testes - DBA Auto Repair

## 🎯 Testes Funcionais

### 1. Teste de Homepage

**Checklist:**
- [ ] Logo DBA aparece no header
- [ ] Menu de navegação funciona
- [ ] Promoção de troca de óleo aparece
- [ ] Cronômetro de 30 minutos funciona
- [ ] Botão "Agendar Agora" rola para seção de agendamento
- [ ] 4 serviços principais aparecem
- [ ] Imagens dos serviços carregam
- [ ] Preços com desconto de 30% aparecem

### 2. Teste de Autenticação

**Teste Login Admin:**
1. Clique em "Entrar"
2. Use: DBA / Sucesso
3. Verifique redirecionamento para /admin
4. Logout funciona

**Teste Login Social:**
1. Clique "Continuar com Google"
2. Janela de autorização abre
3. Após autorização, usuário está logado
4. Mesmo teste com Apple

### 3. Teste de Serviços

**Para cada serviço:**
1. Verifique preço correto (com 30% desconto)
2. Clique "Adicionar ao Carrinho"
3. Badge do carrinho aumenta
4. Serviço aparece no carrinho

### 4. Teste de Carrinho

**Funcionalidades:**
1. Abrir carrinho (ícone no header)
2. Ver serviços adicionados
3. Aumentar quantidade (+)
4. Diminuir quantidade (-)
5. Remover item (ícone lixeira)
6. Total calculado corretamente
7. Preencher dados do cartão
8. Finalizar compra
9. Mensagem de sucesso aparece

### 5. Teste de Agendamento

**Fluxo Completo:**

**5.1. Seleção de Data:**
- [ ] Data atual pré-selecionada
- [ ] Domingos desabilitados (fechado)
- [ ] Datas passadas desabilitadas
- [ ] Pode mudar para outra data

**5.2. Horários:**
- [ ] 08:00 - 17:00: Vermelho (fechado)
- [ ] 17:30 - 21:30: Verde (disponível)
- [ ] Horários ocupados: Vermelho
- [ ] Horário selecionado: Verde escuro

**5.3. Formulário:**
- [ ] Nome obrigatório
- [ ] Telefone obrigatório
- [ ] Email obrigatório
- [ ] Modelo do carro opcional
- [ ] Checkbox SMS promoções funciona

**5.4. Confirmação:**
1. Clique "Confirmar Agendamento"
2. Validação de campos funciona
3. Mensagem de confirmação aparece
4. Horário fica vermelho (ocupado)

### 6. Teste de Notificações

**Após agendamento verificar:**

**Email Cliente:**
- [ ] Email chega para cliente
- [ ] Contém nome do cliente
- [ ] Contém data e hora
- [ ] Lista de serviços correta
- [ ] Total correto
- [ ] Endereço da loja
- [ ] Layout profissional

**Email Admin:**
- [ ] Email chega em Diegosalomao05@gmail.com
- [ ] Título: "Novo Agendamento"
- [ ] Dados do cliente completos
- [ ] Lista de serviços
- [ ] Total do agendamento

**SMS Admin:**
- [ ] SMS chega em +1 (978) 847-4792
- [ ] Contém: nome, data, hora, total
- [ ] Formato legível

### 7. Teste de Mapa

**Localização:**
1. Role até seção "Nossa Localização"
2. Mapa do Google Maps aparece
3. Clique no mapa
4. Abre Google Maps app/web
5. Endereço correto: 1317 Middlesex St, Lowell, MA 01851
6. Rota pode ser calculada

### 8. Teste WhatsApp

**Botão Flutuante:**
1. Botão verde aparece no canto inferior direito
2. Clique no botão
3. Abre WhatsApp com número +1 (978) 847-4792
4. Mensagem pré-definida aparece

### 9. Teste Painel Admin

**Login:**
1. Acesse /admin
2. Login: DBA
3. Senha: Sucesso

**Funcionalidades Admin:**
- [ ] Ver todos agendamentos
- [ ] Filtrar por data
- [ ] Exportar agenda em PDF
- [ ] Gerenciar clientes
- [ ] Adicionar/editar serviços
- [ ] Alterar preços
- [ ] Upload de logo
- [ ] Upload de fotos de serviços
- [ ] Imagens atualizam no site

### 10. Teste Multilíngue

**Português:**
1. Site carrega em português (padrão)
2. Todos textos em português
3. Datas formatadas BR

**Inglês:**
1. Clique em "EN" no header
2. Todos textos mudam para inglês
3. Datas formatadas US
4. Preferência salva (localStorage)

### 11. Teste Responsivo

**Mobile (< 768px):**
- [ ] Menu hamburguer funciona
- [ ] Logo não quebra
- [ ] Cards de serviços empilham
- [ ] Calendário adaptado
- [ ] Formulário legível
- [ ] Botões clicáveis
- [ ] WhatsApp acessível

**Tablet (768px - 1024px):**
- [ ] Layout 2 colunas
- [ ] Navegação funcional
- [ ] Imagens proporcionais

**Desktop (> 1024px):**
- [ ] Layout completo
- [ ] Sidebar do carrinho 500px
- [ ] Animações suaves

## 🔬 Testes Técnicos

### Performance

**Lighthouse Score:**
- [ ] Performance > 90
- [ ] Accessibility > 90
- [ ] Best Practices > 90
- [ ] SEO > 90

**Verificar:**
- [ ] Tempo de carregamento < 3s
- [ ] First Contentful Paint < 1.5s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1

### Segurança

- [ ] HTTPS ativo
- [ ] Variáveis de ambiente não expostas
- [ ] Senhas não aparecem em logs
- [ ] API keys protegidas
- [ ] CORS configurado corretamente

### SEO

- [ ] Título da página correto
- [ ] Meta description presente
- [ ] Open Graph tags configuradas
- [ ] Schema.org markup (LocalBusiness)
- [ ] Sitemap.xml gerado
- [ ] Robots.txt presente

## 📊 Relatório de Testes

Após executar todos os testes, preencha:

```
Data do Teste: __/__/____
Testador: _________________

Total de Testes: 100
Aprovados: ___
Reprovados: ___
Taxa de Sucesso: ___%

Bugs Críticos Encontrados:
1. _________________________
2. _________________________

Bugs Menores:
1. _________________________
2. _________________________

Sugestões de Melhoria:
1. _________________________
2. _________________________

Status Final: [ ] APROVADO [ ] REQUER CORREÇÕES
```

## 🚀 Checklist Pré-Lançamento

Antes de divulgar o site:

- [ ] Todos testes funcionais passaram
- [ ] Notificações funcionando
- [ ] Pagamento testado (modo teste)
- [ ] Domínio personalizado configurado
- [ ] Google Analytics instalado
- [ ] Facebook Pixel instalado (se aplicável)
- [ ] Backup do código feito
- [ ] Documentação atualizada
- [ ] Equipe treinada no painel admin

**Site pronto para produção! 🎉**
