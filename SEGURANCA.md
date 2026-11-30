# Apollus · Relatório de segurança (pentest) e publicação

Data: 30/11/2026 · Escopo: site (`index.html`, `app.js`), banco (`supabase/schema.sql`), função `simular-pix` e configuração de hospedagem (`_headers`).

## Resumo

| # | Achado | Risco | Situação |
|---|--------|-------|----------|
| 1 | Link de reel `javascript:...` executava código ao clicar em "Abrir original" | Alto (XSS) | Corrigido: só aceita `https://` |
| 2 | Endereço de foto/capa podia quebrar o CSS e injetar estilo | Médio | Corrigido: `safeUrl` e `cssUrl` |
| 3 | Contratante podia marcar a negociação como "confirmada" sem pagar | Alto | Corrigido: o banco valida cada etapa |
| 4 | Uma parte podia escrever no chat fingindo ser a outra | Alto | Corrigido: o autor é conferido pelo banco |
| 5 | Proposta podia nascer "aceita" ou com valor e sinal alterados | Alto | Corrigido: trigger de criação |
| 6 | Artista ou contratante podiam alterar o valor inicial ou o texto do contrato | Alto | Corrigido: campos protegidos |
| 7 | Dono do perfil podia transferir o perfil para outro usuário | Médio | Corrigido: `with check` no update |
| 8 | Envio de arquivos sem regra de pasta | Médio | Corrigido: cada usuário só escreve em `midias/<seu id>/` |
| 9 | Biblioteca do mapa (Leaflet) sem verificação de integridade | Médio | Corrigido: SRI (`integrity`) |
| 10 | Sem cabeçalhos de segurança | Médio | Corrigido: `_headers` (CSP, HSTS, anti-clickjacking) |
| 11 | Valores sem limite (proposta, apoio) | Baixo | Corrigido: limites no banco |
| 12 | `'unsafe-inline'` no CSP | Baixo | O código já foi movido para `app.js`; ainda há atalhos `onclick` no HTML gerado. Próximo passo: trocar por eventos no JS |
| 13 | Proposta com `insert ... returning` era bloqueada pela própria regra de leitura | Médio (funcional) | Corrigido: a regra de leitura olha as colunas da própria linha |
| 14 | Confirmação de pagamento pelo navegador | Alto | Só a função `simular-pix` (servidor, com chave secreta) confirma, e só no modo de teste e para quem é o contratante daquela negociação |
| 15 | Modo demonstração guarda dados no navegador (localStorage) | Info | Esperado; o modo conectado usa o Supabase |

## Testes feitos no banco (todos passaram)

Rodados em PostgreSQL 16 simulando três usuários (artista, contratante e intruso):

1. Proposta criada já "aceita" → **bloqueado**
2. Proposta normal → aceita; o sinal vem do cadastro do artista, não do navegador
3. Contratante marca "confirmada" sem pagar → **bloqueado**
4. Contratante aceita a própria proposta → **bloqueado**
5. Contratante escreve no chat como artista → **bloqueado**
6. Chave Pix antes do aceite → **vazia**
7. Leitura direta da tabela de Pix → **vazia**
8. Intruso lê negociações e chat de outros → **vazio**
9. Intruso edita o perfil de um artista → **0 linhas**
10. Intruso troca o dono de um perfil → **0 linhas**
11. Intruso envia arquivo na pasta do artista → **bloqueado**
12. Artista faz contraproposta → ok; artista confirma pagamento → **bloqueado**
13. Alterar o valor inicial → **bloqueado**
14. Contratante aceita a contraproposta → ok, e só agora vê o Pix
15. Servidor (webhook do Pix) confirma o sinal → negociação "confirmada" e o registro aparece no chat
16. Proposta para perfil de demonstração → aceita sozinha, com contrato e cobranças de sinal e saldo gerados pelo banco
17. Projeto de apoio → o valor arrecadado soma o inicial e os apoios pagos

O site no modo conectado também foi testado de ponta a ponta (cadastro, login, proposta, contraproposta entre duas contas, chat, Pix de teste, apoio e área do contratante), com o Supabase simulado.

## Como publicar

O passo a passo completo (Supabase, Edge Function, `config.js` e Cloudflare Pages) está no [README](README.md#como-executar).

Lembretes de segurança:
- No site vai só a chave **anon public**. A `service_role` fica apenas no Supabase (a Edge Function já recebe essa chave automaticamente).
- O segredo `PIX_MODO_TESTE=true` deixa o Pix em teste. Em produção, remova esse segredo e use o webhook assinado do gateway.

## Próximos passos de segurança (quando ligar o Supabase)
- Webhook da AbacatePay numa Edge Function, validando a assinatura do webhook antes de gravar o pagamento.
- Limite de envio de mensagens e propostas por minuto (contra spam).
- Trocar os `onclick` do HTML gerado por eventos no `app.js` e tirar o `'unsafe-inline'` do CSP.
