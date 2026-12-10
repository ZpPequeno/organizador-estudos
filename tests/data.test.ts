import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  addSubject,
  addTask,
  countDone,
  deleteTask,
  filterTasks,
  goalPercent,
  initialData,
  isOverdue,
  loadSaved,
  setGoal,
  todayString,
  toggleTask,
  valid,
  type Data,
  type Task,
} from '../lib/data.ts';

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 't1',
    title: 'Estudar',
    subject: 'javascript',
    date: '',
    done: false,
    ...overrides,
  };
}

function makeData(overrides: Partial<Data> = {}): Data {
  return {
    subjects: [{ id: 'javascript', name: 'JavaScript', color: '#335cff' }],
    tasks: [],
    goal: 5,
    ...overrides,
  };
}

describe('valid()', () => {
  it('aceita dados válidos', () => {
    assert.equal(valid(makeData({ tasks: [makeTask()] })), true);
  });

  it('rejeita valores que não são objeto', () => {
    assert.equal(valid(null), false);
    assert.equal(valid('texto'), false);
    assert.equal(valid(42), false);
    assert.equal(valid([]), false);
  });

  it('rejeita meta fora do intervalo 1..999', () => {
    assert.equal(valid(makeData({ goal: 0 })), false);
    assert.equal(valid(makeData({ goal: 1000 })), false);
    assert.equal(valid(makeData({ goal: 2.5 })), false);
  });

  it('rejeita cor de matéria fora do formato hexadecimal', () => {
    const bad = makeData({
      subjects: [{ id: 'x', name: 'X', color: 'azul' }],
    });
    assert.equal(valid(bad), false);
  });

  it('rejeita tarefa com campo de tipo errado', () => {
    const bad = makeData({ tasks: [makeTask({ done: 'sim' as unknown as boolean })] });
    assert.equal(valid(bad), false);
  });
});

describe('loadSaved()', () => {
  it('sem dados salvos, devolve os dados iniciais sem erro', () => {
    const { data, error } = loadSaved(null);
    assert.equal(error, false);
    assert.deepEqual(data, initialData);
  });

  it('carrega dados salvos válidos', () => {
    const saved = makeData({ goal: 10 });
    const { data, error } = loadSaved(JSON.stringify(saved));
    assert.equal(error, false);
    assert.equal(data.goal, 10);
  });

  it('JSON corrompido devolve os dados iniciais com erro', () => {
    const { data, error } = loadSaved('{não é json');
    assert.equal(error, true);
    assert.deepEqual(data, initialData);
  });

  it('JSON válido com formato inválido devolve os dados iniciais com erro', () => {
    const { data, error } = loadSaved(JSON.stringify({ goal: 0, subjects: [], tasks: [] }));
    assert.equal(error, true);
    assert.deepEqual(data, initialData);
  });
});

describe('regras de tarefas', () => {
  const tasks = [
    makeTask({ id: 'a', title: 'A', date: '2026-12-20', done: false }),
    makeTask({ id: 'b', title: 'B', date: '2026-12-10', done: false }),
    makeTask({ id: 'c', title: 'C', date: '', done: true }),
    makeTask({ id: 'd', title: 'D', subject: 'python', date: '', done: false }),
  ];

  it('filterTasks ordena pendentes antes das concluídas e por prazo', () => {
    const result = filterTasks(tasks, 'all', 'all').map((t) => t.id);
    assert.deepEqual(result, ['b', 'a', 'd', 'c']);
  });

  it('filterTasks filtra por matéria e por situação', () => {
    assert.deepEqual(
      filterTasks(tasks, 'python', 'all').map((t) => t.id),
      ['d'],
    );
    assert.deepEqual(
      filterTasks(tasks, 'all', 'done').map((t) => t.id),
      ['c'],
    );
    assert.deepEqual(
      filterTasks(tasks, 'all', 'pending').map((t) => t.id),
      ['b', 'a', 'd'],
    );
  });

  it('addTask adiciona com o título sem espaços extras e ignora título vazio', () => {
    const data = makeData();
    const added = addTask(data, '  Praticar funções  ', 'javascript', '2026-12-15');
    assert.equal(added.tasks.length, 1);
    assert.equal(added.tasks[0].title, 'Praticar funções');
    assert.equal(added.tasks[0].done, false);
    assert.equal(addTask(data, '   ', 'javascript', '').tasks.length, 0);
    assert.equal(addTask(data, 'Título', '', '').tasks.length, 0);
  });

  it('toggleTask inverte o estado só da tarefa informada', () => {
    const data = makeData({ tasks });
    const toggled = toggleTask(data, 'a');
    assert.equal(toggled.tasks.find((t) => t.id === 'a')?.done, true);
    assert.equal(toggled.tasks.find((t) => t.id === 'b')?.done, false);
  });

  it('deleteTask remove só a tarefa informada', () => {
    const data = makeData({ tasks });
    const removed = deleteTask(data, 'b');
    assert.deepEqual(
      removed.tasks.map((t) => t.id),
      ['a', 'c', 'd'],
    );
  });

  it('countDone e goalPercent calculam o progresso', () => {
    assert.equal(countDone(tasks), 1);
    assert.equal(goalPercent(1, 5), 20);
    assert.equal(goalPercent(10, 5), 100);
  });

  it('isOverdue marca tarefa pendente com prazo passado', () => {
    assert.equal(isOverdue(makeTask({ date: '2026-01-01' }), '2026-12-10'), true);
    assert.equal(isOverdue(makeTask({ date: '2026-12-20' }), '2026-12-10'), false);
    assert.equal(isOverdue(makeTask({ date: '2026-01-01', done: true }), '2026-12-10'), false);
    assert.equal(isOverdue(makeTask({ date: '' }), '2026-12-10'), false);
  });
});

describe('regras de matérias e meta', () => {
  it('addSubject adiciona com a próxima cor e devolve o id', () => {
    const data = makeData();
    const result = addSubject(data, 'Python');
    assert.ok(!('error' in result));
    if ('error' in result) return;
    assert.equal(result.data.subjects.length, 2);
    assert.equal(result.data.subjects[1].name, 'Python');
    assert.equal(result.data.subjects[1].color, '#b04b16');
    assert.equal(typeof result.id, 'string');
  });

  it('addSubject rejeita nome duplicado sem diferenciar maiúsculas', () => {
    const data = makeData();
    const result = addSubject(data, 'javascript');
    assert.ok('error' in result);
    if (!('error' in result)) return;
    assert.equal(result.error, 'Essa matéria já existe.');
    assert.equal(result.data.subjects.length, 1);
  });

  it('addSubject rejeita nome vazio', () => {
    const result = addSubject(makeData(), '   ');
    assert.ok('error' in result);
  });

  it('setGoal aceita 1..999 e rejeita fora do intervalo', () => {
    const data = makeData();
    assert.equal(setGoal(data, 10).goal, 10);
    assert.equal(setGoal(data, 0).goal, 5);
    assert.equal(setGoal(data, 1000).goal, 5);
    assert.equal(setGoal(data, 2.5).goal, 5);
  });
});

describe('todayString()', () => {
  it('formata a data local como AAAA-MM-DD', () => {
    assert.equal(todayString(new Date(2026, 11, 10, 15, 30)), '2026-12-10');
    assert.equal(todayString(new Date(2026, 0, 5, 9, 0)), '2026-01-05');
  });
});
