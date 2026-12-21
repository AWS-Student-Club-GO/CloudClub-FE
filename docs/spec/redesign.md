# Conciliar o redesign com homolog

Situação em 21/12/2026: `feat/aws-builder-center-design` (commit `495e6b7`) saiu do commit
`55c5630` da `main`, antes das mudanças de diretoria, evento e deploy.
O Git acusa conflito só em `src/App.jsx`, mas **o conteúdo desatualizado está em
`src/data/clubData.js`, que não gera conflito**. É fácil passar despercebido.

## Caminho sugerido

O redesign separa os dados em `src/data/clubData.js`, estrutura melhor que a atual. A sugestão é
manter o visual e a estrutura do redesign e trazer para ele o conteúdo de `homolog`.

1. Atualize a branch: `git fetch` e `git merge origin/homolog`.
2. Em `src/App.jsx`, fique com a versão do redesign e leve o conteúdo para `clubData.js`.
3. Aplique a tabela abaixo.
4. Confira que `api/`, `.github/workflows/`, `.env.example`, `.gitignore` e `eslint.config.js`
   continuam iguais aos de `homolog`.
5. Rode `npm run lint` e `npm run build` e abra o site no desktop e no celular.
6. Abra o PR para `homolog`, não para `main`.

## O que corrigir em `clubData.js`

| Item | Está no redesign | Deve ficar |
|---|---|---|
| `TEAM_MEMBERS` | Ricardo Neres e Jéssica Canuto | Remover os dois cards e o import `ricardoImg` |
| Lucas | "Lucas Téofilo", Vice-líder | "Lucas Teófilo", Capitão / Líder, `captain: true` |
| Janine | Vice-líder | Capitã / Líder, `captain: true` |
| Maria Paula | Capitã / Líder, `captain: true` | Co-líder, `captain: false` |
| Ordem do time | — | Lucas, Janine, Maria, Pedro e os demais |
| Evento #3 | `status: 'upcoming'`, "Próximo encontro" | `status: 'past'`, "Realizado" |
| Evento #3, `price` | "Evento gratuito (Vagas Limitadas)" | "Evento encerrado" |
| Evento #3, `summary` e `description` | Texto de convite | Texto no passado (copiar de `homolog`) |
| Evento #4 | Não existe | Adicionar o mock `nextEvent` de `homolog`, com `status: 'upcoming'` |

## O que corrigir em `App.jsx`

- O botão de evento `upcoming` diz "Garantir vaga no Sympla". O #4 ainda não tem Sympla: o link
  é o Meetup, então o texto deve ser algo como "Acompanhar no Meetup".
- Pop-up do próximo evento: existe em `homolog`; confirmar se continua no redesign.
- Sorteios aparecem em três lugares: barra do topo, menu e rodapé. Podem ficar em `homolog`, mas
  **não podem ir para a `main`** até a diretoria liberar.

## Como conferir

```bash
grep -rnE "Jéssica|Téofilo|ricardoImg" src/data src/App.jsx   # não deve retornar nada
grep -rnE "CLUB_LINKS\.sorteio|sorteio-student-club" src     # vazio no que for para a main
```
