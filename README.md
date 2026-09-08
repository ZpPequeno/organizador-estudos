# Caderno — Organizador de estudos

[Experimente o organizador](https://meu-caderno-de-estudos-jv.robertfc.chatgpt.site)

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

- `app/page.tsx`: componentes, estado, eventos, filtros e armazenamento.
- `app/globals.css`: layout, cores e adaptação para celular.
- `app/layout.tsx`: idioma e informações da página.

O projeto usa JavaScript com tipagem TypeScript, React e Vinext. Os tipos documentam a estrutura de matérias e tarefas. Comece explorando as funções `addTask`, `addSubject` e `update`.

## Limitações

Dados locais em um único navegador. A meta é cumulativa, sem renovação semanal. O código inclui uma ferramenta de leitura para navegadores que suportem WebMCP; essa integração não foi verificada em um contexto compatível nesta sessão.
