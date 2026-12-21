# Histórico e pendências

## Feito em 21/12/2026

| O quê | Por quê | Onde |
|---|---|---|
| Workflow de deploy na Vercel | A integração antiga parou com a troca de organização | PR #39, `homolog` |
| Pop-up do evento #3 removido e evento marcado como encerrado | O evento já aconteceu | PR #39, `homolog` |
| Botão de sorteios fora da `main` | Pedido da organização; continua em homologação | PR #39 |
| Nova diretoria e time atualizado | Mudança de gestão | PR #39, `homolog` |
| Mock e pop-up do evento #4 | Preparar a próxima edição sem expor dados não confirmados | `homolog` |
| Rota `/api/emails` | Integrar o Apps Script sem expor o token | PR #39, `homolog` |
| Correção do lint (`thaysaImg` sem uso) | O lint agora bloqueia o deploy | PR #39, `homolog` |

## Verificado

- Lint e build passam em `homolog` e no PR #39.
- As versões de `main` e `homolog` foram conferidas no navegador, no desktop.
- `/api/emails` foi testada localmente com um Apps Script simulado (200, 400, 401, 502 e 503).

## Não verificado

- Deploy pelo workflow, envio real de e-mail e layout no celular.

## Pendências

| # | Tarefa | Quem |
|---|---|---|
| 1 | Gravar `VERCEL_TOKEN` e conferir o deploy de `homolog` | Responsável pela conta da Vercel |
| 2 | Fazer o merge do PR #39 com merge commit | Diretoria / mantenedores |
| 3 | Conciliar o redesign seguindo [redesign.md](redesign.md) | Pedro |
| 4 | Ativar o Apps Script seguindo [emails.md](emails.md) | Responsável pela conta Google |
| 5 | Confirmar data, local e inscrição do evento #4 | Diretoria |
| 6 | Enviar o link dos certificados do evento #3 | Diretoria |
| 7 | Decidir quem usa o disparo de e-mails e se haverá tela | Diretoria e Pedro |

## Como manter

Ao terminar uma tarefa, atualize a tabela de pendências e o contexto que mudou. Escreva o que é
verdade hoje e apague o que deixou de ser; o Git guarda o passado.
