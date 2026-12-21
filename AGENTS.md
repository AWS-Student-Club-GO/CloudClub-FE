# AGENTS.md — AWS Student Club GO

Ponto de entrada para qualquer pessoa ou IA que trabalhe neste repositório.
Leia este arquivo inteiro e depois só o contexto da sua tarefa.

> Retrato de **21/12/2026**. Confira o estado real (`git`, PRs, secrets) antes de agir
> e atualize estes arquivos quando algo mudar.

## O projeto

Site institucional do AWS Student Club GO, comunidade de cloud em Goiás.
React 19 + Vite, sem TypeScript, sem banco de dados e sem testes automatizados. Hospedado na Vercel.
Produção: <https://studentclubgo.vercel.app>

```bash
npm ci
npm run dev      # desenvolvimento
npm run lint     # obrigatório passar: o deploy falha se não passar
npm run build
```

## Leia primeiro: conflito em aberto

A branch `feat/aws-builder-center-design` (redesign) partiu da `main` antiga. Ela conflita com
`homolog` em `src/App.jsx` e ainda traz a diretoria anterior, o evento #3 como "próximo" e os
links de sorteio. **Não faça merge antes de seguir [docs/spec/redesign.md](docs/spec/redesign.md).**

## Branches

| Branch | Papel | Deploy |
|---|---|---|
| `main` | Produção. Só aceita mudança por PR | Produção |
| `homolog` | Homologação: evento #4 (mock) e sorteios | Preview |
| `chore/pos-evento-03` | PR #39 para a `main` | Não |
| `feat/aws-builder-center-design` | Redesign em andamento | Não |
| `spec` | Esta documentação | Não |

Fluxo: branch de trabalho → `homolog` → PR para `main`. Use **merge commit**, não squash:
`homolog` compartilha commits com o PR #39 e o squash gera conflito depois.

## Contextos

| Arquivo | Quando ler |
|---|---|
| [docs/spec/redesign.md](docs/spec/redesign.md) | Conciliar o redesign com `homolog` |
| [docs/spec/conteudo.md](docs/spec/conteudo.md) | Mexer em time, eventos, sorteios ou certificados |
| [docs/spec/deploy.md](docs/spec/deploy.md) | Mexer em deploy, Vercel ou variáveis |
| [docs/spec/emails.md](docs/spec/emails.md) | Mexer no disparo de e-mails |
| [docs/spec/commits.md](docs/spec/commits.md) | Antes de qualquer commit |
| [docs/spec/historico.md](docs/spec/historico.md) | Entender o que foi feito, por quê e o que falta |

## Onde fica cada coisa (`homolog`)

- `src/App.jsx`: o site inteiro. Os dados (eventos, time, FAQ) são constantes no topo do arquivo.
- `src/App.css`: estilos.
- `src/components/`: versão antiga do site, **não importada** por `App.jsx`.
- `api/emails.js`: única rota de servidor.
- `.github/workflows/deploy-vercel.yml`: deploy.
- `worker.js` e `.openai/hosting.json`: de outra hospedagem; a Vercel não usa.

## Regras

**Segurança**
- Este repositório é **público**. Nunca coloque token, senha, chave ou URL privada em código,
  documentação, commit, PR, issue ou log. Só os nomes das variáveis, em `.env.example`.
- Não use o prefixo `VITE_` em segredo: o Vite embute esse valor no JavaScript do navegador.
- Se um segredo vazar, revogue e gere outro. Apagar o commit não resolve.
- IA não cria, digita nem pede tokens no chat. Isso é feito por uma pessoa autorizada.

**Pessoas**
- Nome, foto, cargo e links só mudam a pedido da diretoria. Não deduza cargo nem dado pessoal.
- E-mails só para quem autorizou o contato, com pedido de descadastro respeitado.
- Lista de destinatários não entra no repositório nem em log.

**Conteúdo**
- Não invente data, local, palestrante, patrocinador ou número. Sem confirmação, use "a confirmar".
- Mock fica só em `homolog`, marcado com `MOCK` no código.

**Trabalho**
- Commits pequenos, um assunto cada: tipo em inglês, descrição em português.
  Veja [docs/spec/commits.md](docs/spec/commits.md).
- Não faça push direto na `main` nem force push em branch compartilhada.
- Não sobrescreva o trabalho de outra pessoa para resolver conflito: concilie ou pergunte.
- Peça aprovação humana antes de publicar em produção ou disparar e-mail real.
- Diga o que testou e o que não testou.
