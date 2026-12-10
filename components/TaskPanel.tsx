import { ListTodo, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { isOverdue } from '@/lib/data';
import type { Data, Task } from '@/lib/data';

type TaskPanelProps = {
  data: Data;
  tasks: Task[];
  filter: string;
  onFilterChange: (value: string) => void;
  title: string;
  onTitleChange: (value: string) => void;
  taskSubject: string;
  onTaskSubjectChange: (value: string) => void;
  date: string;
  onDateChange: (value: string) => void;
  onAddTask: (e: React.FormEvent) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  ready: boolean;
  today: string;
};

const FILTERS: Array<[string, string]> = [
  ['all', 'Todas'],
  ['pending', 'Pendentes'],
  ['done', 'Concluídas'],
];

export default function TaskPanel({
  data,
  tasks,
  filter,
  onFilterChange,
  title,
  onTitleChange,
  taskSubject,
  onTaskSubjectChange,
  date,
  onDateChange,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  ready,
  today,
}: TaskPanelProps) {
  return (
    <section className="task-panel">
      <div className="section-title">
        <h2>Seu plano de estudos</h2>
        <span>
          {tasks.length} {tasks.length === 1 ? 'tarefa' : 'tarefas'}
        </span>
      </div>
      <form className="task-form" onSubmit={onAddTask}>
        <label htmlFor="task-title">O que você vai estudar?</label>
        <Input
          id="task-title"
          placeholder="Ex.: Praticar funções em JavaScript"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          required
          maxLength={180}
        />
        <div className="form-row">
          <label>
            Matéria
            <select
              value={taskSubject}
              onChange={(e) => onTaskSubjectChange(e.target.value)}
              required
            >
              {data.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <label htmlFor="task-date">
            Prazo <span className="optional">(opcional)</span>
            <Input
              id="task-date"
              type="date"
              value={date}
              onChange={(e) => onDateChange(e.target.value)}
            />
          </label>
          <Button type="submit" disabled={!ready || !title.trim()}>
            <Plus size={17} />
            Adicionar
          </Button>
        </div>
      </form>
      <div className="filters" aria-label="Filtrar tarefas">
        {FILTERS.map(([value, label]) => (
          <button
            key={value}
            aria-pressed={filter === value}
            className={filter === value ? 'selected' : ''}
            onClick={() => onFilterChange(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="task-list">
        {tasks.length ? (
          tasks.map((t) => {
            const s = data.subjects.find((s) => s.id === t.subject);
            const overdue = isOverdue(t, today);
            return (
              <article key={t.id} className={'task ' + (t.done ? 'completed' : '')}>
                <input
                  className="check"
                  type="checkbox"
                  checked={t.done}
                  aria-label={
                    'Marcar ' + t.title + ' como ' + (t.done ? 'pendente' : 'concluída')
                  }
                  onChange={() => onToggleTask(t.id)}
                />
                <div className="task-content">
                  <h3>{t.title}</h3>
                  <div className="task-meta">
                    <span style={{ color: s?.color }}>
                      <span className="dot" style={{ background: s?.color }} />
                      {s?.name || 'Sem matéria'}
                    </span>
                    {t.date && (
                      <span className={overdue ? 'overdue' : ''}>
                        {new Date(t.date + 'T12:00:00').toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'short',
                        })}
                        {overdue ? ' · Atrasada' : ''}
                      </span>
                    )}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={'Excluir ' + t.title}
                  onClick={() => {
                    if (window.confirm('Excluir esta tarefa?')) onDeleteTask(t.id);
                  }}
                >
                  <Trash2 size={16} />
                </Button>
              </article>
            );
          })
        ) : (
          <div className="empty">
            <span>
              <ListTodo size={29} />
            </span>
            <h3>
              {data.tasks.length ? 'Nenhuma tarefa neste filtro' : 'Seu plano começa aqui'}
            </h3>
            <p>
              {data.tasks.length
                ? 'Escolha outro filtro para ver suas tarefas.'
                : 'Adicione uma tarefa acima. Pequenos passos também contam.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
