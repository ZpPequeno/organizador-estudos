# Caderno — Organizador de estudos

[Experimente o organizador](https://meu-caderno-de-estudos-jv.robertfc.chatgpt.site)

![Print do organizador funcionando](docs/print.png)

Organizador pessoal em português para cadastrar matérias, planejar tarefas com prazo, acompanhar conclusões e definir uma meta de tarefas.

## Executar

Requer Node.js 22.13 ou superior.

```sh
npm install
npm run dev
```

Abra o endereço informado no terminal. Para validar a versão de produção, use `npm run build`.

## Como usar

1. Adicione matérias pelo botão + na lateral.
2. Escreva uma tarefa, selecione a matéria e, opcionalmente, um prazo.
3. Marque a caixa ao terminar. Use os filtros para revisar pendências.
4. Ajuste sua meta no painel à direita. A meta considera todas as tarefas concluídas e é salva ao sair do campo.

Os dados são armazenados no localStorage do navegador, neste dispositivo. Não há sincronização, conta ou envio de dados de estudo para um servidor. Limpar o armazenamento do navegador remove os dados.

## Para estudar o código

- `app/page.tsx`: estado, eventos e composição da página.
- `lib/data.ts`: tipos, validação dos dados salvos e regras de matérias, tarefas e meta (sem interface).
- `components/Sidebar.tsx`: lateral com matérias e formulário de nova matéria.
- `components/TaskPanel.tsx`: formulário, filtros e lista de tarefas.
- `components/GoalPanel.tsx`: cartão de meta e dica de estudo.
- `tests/data.test.ts`: testes das regras em `lib/data.ts` (`npm test`).

O projeto usa JavaScript com tipagem TypeScript, React e Vinext. Os tipos documentam a estrutura de matérias e tarefas. Comece explorando as funções `addTask`, `addSubject` e `update`.

## Limitações

Dados locais em um único navegador. A meta é cumulativa, sem renovação semanal.
