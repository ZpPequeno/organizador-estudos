export type Subject = { id: string; name: string; color: string };
export type Task = { id: string; title: string; subject: string; date: string; done: boolean };
export type Data = { subjects: Subject[]; tasks: Task[]; goal: number };

export const STORAGE_KEY = 'caderno-estudos-v1';
export const SUBJECT_COLORS = ['#335cff', '#b04b16', '#087e75', '#8750c4', '#be3563'];
export const initialData: Data = {
  subjects: [{ id: 'javascript', name: 'JavaScript', color: SUBJECT_COLORS[0] }],
  tasks: [],
  goal: 5,
};

/** Valida dados carregados do armazenamento antes de usá-los. */
export function valid(value: unknown): value is Data {
  if (!value || typeof value !== 'object') return false;
  const d = value as Data;
  return (
    Number.isInteger(d.goal) &&
    d.goal > 0 &&
    d.goal <= 999 &&
    Array.isArray(d.subjects) &&
    d.subjects.every(
      (s) =>
        typeof s.id === 'string' &&
        typeof s.name === 'string' &&
        /^#[0-9a-f]{6}$/i.test(s.color),
    ) &&
    Array.isArray(d.tasks) &&
    d.tasks.every(
      (t) =>
        typeof t.id === 'string' &&
        typeof t.title === 'string' &&
        typeof t.subject === 'string' &&
        typeof t.date === 'string' &&
        typeof t.done === 'boolean',
    )
  );
}

/** Lê os dados salvos (texto do localStorage) e devolve os dados + se houve erro. */
export function loadSaved(raw: string | null): { data: Data; error: boolean } {
  if (!raw) return { data: initialData, error: false };
  try {
    const saved: unknown = JSON.parse(raw);
    if (!valid(saved)) return { data: initialData, error: true };
    return { data: saved, error: false };
  } catch {
    return { data: initialData, error: true };
  }
}

export function serialize(data: Data): string {
  return JSON.stringify(data);
}

/** Data de hoje no formato AAAA-MM-DD (horário local, sem deslocamento de UTC). */
export function todayString(now = new Date()): string {
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
}

export function isOverdue(task: Task, today: string): boolean {
  return !task.done && Boolean(task.date) && task.date < today;
}

export function countDone(tasks: Task[]): number {
  return tasks.filter((t) => t.done).length;
}

export function goalPercent(done: number, goal: number): number {
  return Math.min(100, Math.round((done / goal) * 100));
}

/** Filtra e ordena as tarefas: pendentes antes das concluídas e por prazo. */
export function filterTasks(tasks: Task[], subject: string, filter: string): Task[] {
  return tasks
    .filter(
      (t) =>
        (subject === 'all' || t.subject === subject) &&
        (filter === 'all' || (filter === 'done' ? t.done : !t.done)),
    )
    .sort(
      (a, b) =>
        Number(a.done) - Number(b.done) ||
        (a.date || '9999').localeCompare(b.date || '9999'),
    );
}

export function createTask(title: string, subject: string, date: string): Task {
  return { id: crypto.randomUUID(), title: title.trim(), subject, date, done: false };
}

export function addTask(data: Data, title: string, subject: string, date: string): Data {
  if (!title.trim() || !subject) return data;
  return { ...data, tasks: [...data.tasks, createTask(title, subject, date)] };
}

export function toggleTask(data: Data, id: string): Data {
  return {
    ...data,
    tasks: data.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
  };
}

export function deleteTask(data: Data, id: string): Data {
  return { ...data, tasks: data.tasks.filter((t) => t.id !== id) };
}

export function addSubject(
  data: Data,
  name: string,
): { data: Data; id: string } | { data: Data; error: string } {
  const trimmed = name.trim();
  if (!trimmed) return { data, error: 'Informe o nome da matéria.' };
  if (
    data.subjects.some((s) => s.name.toLocaleLowerCase() === trimmed.toLocaleLowerCase())
  ) {
    return { data, error: 'Essa matéria já existe.' };
  }
  const id = crypto.randomUUID();
  const subject: Subject = {
    id,
    name: trimmed,
    color: SUBJECT_COLORS[data.subjects.length % SUBJECT_COLORS.length],
  };
  return { data: { ...data, subjects: [...data.subjects, subject] }, id };
}

export function setGoal(data: Data, goal: number): Data {
  if (!Number.isInteger(goal) || goal < 1 || goal > 999) return data;
  return { ...data, goal };
}
