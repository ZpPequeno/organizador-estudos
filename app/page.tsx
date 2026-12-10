'use client';

import { useEffect, useState } from 'react';
import { BookOpen, Check, ListTodo } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import TaskPanel from '@/components/TaskPanel';
import GoalPanel from '@/components/GoalPanel';
import {
  addSubject as addSubjectTo,
  addTask as addTaskTo,
  countDone,
  deleteTask as deleteTaskFrom,
  filterTasks,
  goalPercent,
  initialData,
  loadSaved,
  serialize,
  setGoal as setGoalIn,
  STORAGE_KEY,
  todayString,
  toggleTask as toggleTaskIn,
  type Data,
} from '@/lib/data';

export default function Home() {
  const [data, setData] = useState<Data>(initialData);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState('');
  const [subject, setSubject] = useState('all');
  const [filter, setFilter] = useState('all');
  const [title, setTitle] = useState('');
  const [taskSubject, setTaskSubject] = useState('javascript');
  const [date, setDate] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [showSubject, setShowSubject] = useState(false);

  useEffect(() => {
    let loaded = initialData;
    try {
      const { data: saved, error } = loadSaved(localStorage.getItem(STORAGE_KEY));
      if (error) {
        setNotice(
          'Não foi possível carregar seus dados salvos. Verifique o armazenamento do navegador antes de continuar.',
        );
      } else {
        loaded = saved;
        setTaskSubject(saved.subjects[0]?.id || '');
      }
    } catch {
      setNotice(
        'Não foi possível carregar seus dados salvos. Verifique o armazenamento do navegador antes de continuar.',
      );
    }
    setData(loaded);
    setReady(true);
  }, []);

  function update(next: Data) {
    try {
      localStorage.setItem(STORAGE_KEY, serialize(next));
      setNotice('');
    } catch {
      setNotice('As alterações estão apenas nesta sessão: o navegador não permitiu salvar.');
    }
    setData(next);
  }

  const done = countDone(data.tasks);
  const percent = goalPercent(done, data.goal);
  const tasks = filterTasks(data.tasks, subject, filter);
  const today = todayString();

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !taskSubject) return;
    update(addTaskTo(data, title, taskSubject, date));
    setTitle('');
    setDate('');
  }

  function addSubject(e: React.FormEvent) {
    e.preventDefault();
    const result = addSubjectTo(data, newSubject);
    if ('error' in result) {
      setNotice(result.error);
      return;
    }
    update(result.data);
    setTaskSubject(result.id);
    setNewSubject('');
    setShowSubject(false);
  }

  return (
    <div className="shell">
      <Sidebar
        data={data}
        subject={subject}
        onSelectSubject={setSubject}
        showSubjectForm={showSubject}
        onToggleSubjectForm={() => setShowSubject(!showSubject)}
        newSubject={newSubject}
        onNewSubjectChange={setNewSubject}
        onAddSubject={addSubject}
        ready={ready}
      />
      <main>
        <header className="topline">
          <span>Meu organizador</span>
          <span className="status">
            <span className="dot" />
            {ready ? 'Espaço pessoal' : 'Carregando'}
          </span>
        </header>
        <div className="heading">
          <div>
            <p className="eyebrow">PLANEJAR · PRATICAR · APRENDER</p>
            <h1>
              {subject === 'all'
                ? 'Hora de aprender.'
                : data.subjects.find((s) => s.id === subject)?.name}
            </h1>
            <p>Organize o próximo passo e acompanhe suas conquistas.</p>
          </div>
          <span className="heading-icon">
            <BookOpen size={34} />
          </span>
        </div>
        {notice && (
          <p role="alert" className="notice">
            {notice}
          </p>
        )}
        <section className="stats" aria-label="Resumo dos estudos">
          <div>
            <span>
              <ListTodo size={18} />
              Para fazer
            </span>
            <strong>
              {data.tasks.length - done}
              <small> tarefas</small>
            </strong>
          </div>
          <div>
            <span>
              <Check size={18} />
              Concluídas
            </span>
            <strong>
              {done}
              <small> conquistas</small>
            </strong>
          </div>
          <div>
            <span>
              <BookOpen size={18} />
              Matérias
            </span>
            <strong>
              {data.subjects.length}
              <small> em estudo</small>
            </strong>
          </div>
        </section>
        <div className="workspace">
          <TaskPanel
            data={data}
            tasks={tasks}
            filter={filter}
            onFilterChange={setFilter}
            title={title}
            onTitleChange={setTitle}
            taskSubject={taskSubject}
            onTaskSubjectChange={setTaskSubject}
            date={date}
            onDateChange={setDate}
            onAddTask={addTask}
            onToggleTask={(id) => update(toggleTaskIn(data, id))}
            onDeleteTask={(id) => update(deleteTaskFrom(data, id))}
            ready={ready}
            today={today}
          />
          <GoalPanel
            done={done}
            goal={data.goal}
            percent={percent}
            onGoalChange={(n) => update(setGoalIn(data, n))}
          />
        </div>
        <footer>Seu ritmo. Seu progresso.</footer>
      </main>
    </div>
  );
}
