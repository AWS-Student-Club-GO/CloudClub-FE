# Commits

Seguimos o [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/):
**tipo em inglês, descrição em português**.

```
tipo(escopo): descrição curta no presente
```

| Tipo | Quando usar | Exemplo |
|---|---|---|
| `feat` | Algo novo para quem usa o site | `feat(eventos): adiciona card do evento #4` |
| `fix` | Correção de erro | `fix(time): corrige grafia de Lucas Teófilo` |
| `chore` | Manutenção sem efeito no site | `chore(git): ignora arquivos .env` |
| `docs` | Documentação | `docs(spec): documenta o deploy` |
| `style` | Formatação, sem mudar comportamento | `style(app): ajusta indentação` |
| `refactor` | Reorganiza código, mesmo resultado | `refactor(eventos): move dados para clubData` |
| `perf` | Desempenho | `perf(imagens): reduz tamanho das fotos` |
| `test` | Testes | `test(emails): cobre token inválido` |
| `ci` | GitHub Actions e deploy | `ci(vercel): publica homolog em preview` |

Escopos comuns: `time`, `eventos`, `sorteios`, `emails`, `vercel`, `spec`. O escopo é opcional.

## Regras

- **Um assunto por commit.** Se a descrição precisa de "e", provavelmente são dois commits.
- Cada commit deve passar no lint e no build sozinho, para poder ser revertido sem quebrar o resto.
- Descrição com até 72 caracteres, minúscula e sem ponto final: "adiciona", não "adicionado".
- Use o corpo do commit para explicar o **porquê**, quando não for óbvio.
- Antes de commitar, revise com `git diff --staged`. Use `git add -p` para separar assuntos no
  mesmo arquivo.
- Nada de segredo, `node_modules`, `dist` ou arquivo sem relação com o assunto.
- Não reescreva commits já publicados em branch compartilhada sem combinar com o time.

## Exemplo

Em vez de `feat: atualiza diretoria e encerra evento #3`:

```
feat(time): atualiza diretoria e integrantes
feat(eventos): marca evento #3 como encerrado
feat(eventos): remove pop-up do evento #3
```
