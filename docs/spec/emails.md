# Disparo de e-mails

```
quem dispara ──POST + EMAIL_ADMIN_KEY──▶ /api/emails (Vercel)
             ──POST + APPS_SCRIPT_TOKEN──▶ Apps Script ──▶ fila na planilha ──▶ Gmail
```

O Apps Script "Disparo de E-mails - API" fica na conta Google do clube. Ele grava os pedidos em uma
planilha e envia em lotes de até 100 a cada 5 minutos, dentro da cota diária do Google.
A rota existe para que o token do script nunca chegue ao navegador.

## Usar

```bash
curl -X POST https://<deploy>/api/emails \
  -H "Authorization: Bearer $EMAIL_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "campaign_id": "teste-01",
    "tipo": "informativo",
    "titulo": "Olá, {{nome}}",
    "descricao": "Texto do e-mail.",
    "botao": { "texto": "Saiba mais", "url": "https://studentclubgo.vercel.app" },
    "remetente": "AWS Student Club GO",
    "destinatarios": [{ "email": "voce@example.com", "nome": "Você" }]
  }'
```

| Campo | Regra |
|---|---|
| `tipo` | `informativo`, `aviso` ou `promocional` (este inclui o texto de descadastro) |
| `titulo` | Obrigatório, até 200 caracteres |
| `descricao` | Obrigatória, até 20.000 caracteres |
| `botao.url` | Opcional, só `https://` |
| `destinatarios` | Obrigatório, até 5.000 por pedido; repetidos são ignorados |
| `campaign_id` | Opcional; repetir um valor é recusado, o que evita envio duplicado |

Para acompanhar: `{ "acao": "status", "campaign_id": "teste-01" }`.

| Resposta | Significado |
|---|---|
| 200 | Aceito na fila. **Não** significa entregue |
| 400 | JSON inválido ou recusado pelo Apps Script, inclusive por token errado |
| 401 | `EMAIL_ADMIN_KEY` ausente ou errada |
| 502 | Apps Script fora do ar ou resposta inesperada |
| 503 | Variáveis não configuradas |

## Ativar (feito por quem tem acesso à conta do clube)

Em 21/12/2026 o script já está implantado e `APPS_SCRIPT_URL` está gravada: ele responde e recusa
pedidos sem token. Falta confirmar que o `setup` foi executado e gravar os outros dois secrets.

1. No editor, executar `setup` e autorizar. Isso cria a planilha, o token e o agendamento.
2. Implantar → Nova implantação → App da Web, executando como a conta do clube, com acesso para
   "Qualquer pessoa". O script recusa pedidos sem o token.
3. Gravar `APPS_SCRIPT_URL`, `APPS_SCRIPT_TOKEN` (o `API_TOKEN` das propriedades do script) e
   `EMAIL_ADMIN_KEY` (senha longa e aleatória) no GitHub.
4. Rodar o deploy e enviar um teste para o próprio e-mail.

## Limites conhecidos

- A rota foi testada só com um Apps Script simulado. Falta um envio real.
- Não existe tela de disparo. Se for criada, a senha é digitada por quem usa e **não** pode ir no
  código do site. Uma tela pública precisa de login de verdade.
- `homolog` e produção usam os mesmos secrets, então **um disparo em homolog envia e-mail real**.
  Para separar, crie secrets por ambiente (`homolog` e `production`) no GitHub.
- O descadastro é manual: a pessoa responde "descadastrar" e alguém precisa tirá-la da lista.
