# Deploy

O repositório mudou de organização e a integração Git da Vercel parou de funcionar: o projeto
`studentclubgo` ainda aponta para o endereço antigo. Por isso o deploy passou para o GitHub
Actions, em `.github/workflows/deploy-vercel.yml`.

| Evento | Resultado |
|---|---|
| Push na `main` | Deploy de produção |
| Push na `homolog` | Deploy de preview; o link sai no resumo da execução |
| Execução manual | Vale só para essas duas branches |

Etapas: confere os secrets → `npm ci` → lint → `vercel pull` → `vercel build` → `vercel deploy`.

## Variáveis

Ficam em GitHub → Settings → Secrets and variables → Actions. Situação em 21/12/2026:

| Nome | Uso | Situação |
|---|---|---|
| `VERCEL_ORG_ID` | Conta do clube na Vercel | Configurada |
| `VERCEL_PROJECT_ID` | Projeto `studentclubgo` | Configurada |
| `VERCEL_TOKEN` | Autoriza o deploy | **Falta** |
| `APPS_SCRIPT_URL` | URL do App da Web do Apps Script | Configurada |
| `APPS_SCRIPT_TOKEN` | O `API_TOKEN` do Apps Script | **Falta** |
| `EMAIL_ADMIN_KEY` | Senha para chamar `/api/emails` | **Falta** |

Sem `VERCEL_TOKEN` o workflow para na primeira etapa e avisa o que falta.
As três de e-mail são opcionais para o deploy.

Quem tem acesso grava cada valor assim, sem que ele apareça no terminal:

```bash
gh secret set VERCEL_TOKEN -R AWS-Student-Club-GO/CloudClub-FE
```

Quem só desenvolve não precisa dos valores: o GitHub os usa sozinho.

## Cuidados

- **Ainda não houve deploy por este workflow.** As duas execuções pararam por falta de secrets.
  O primeiro deploy precisa ser conferido, inclusive se as variáveis chegam à rota `/api/emails`.
- Se alguém reconectar a integração Git na Vercel, desligue o deploy automático dela. Senão cada
  push publica duas vezes.
- As variáveis são aplicadas no deploy. Depois de trocar uma, rode o workflow de novo.
