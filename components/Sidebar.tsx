import { BookOpen, GraduationCap, ListTodo, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Data } from '@/lib/data';

type SidebarProps = {
  data: Data;
  subject: string;
  onSelectSubject: (id: string) => void;
  showSubjectForm: boolean;
  onToggleSubjectForm: () => void;
  newSubject: string;
  onNewSubjectChange: (value: string) => void;
  onAddSubject: (e: React.FormEvent) => void;
  ready: boolean;
};

export default function Sidebar({
  data,
  subject,
  onSelectSubject,
  showSubjectForm,
  onToggleSubjectForm,
  newSubject,
  onNewSubjectChange,
  onAddSubject,
  ready,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <a href="/" className="brand">
        <span className="brand-icon">
          <BookOpen size={23} />
        </span>
        caderno<span className="brand-dot">.</span>
      </a>
      <p className="eyebrow">SEU ESPAÇO DE ESTUDO</p>
      <button
        className={'nav-item ' + (subject === 'all' ? 'active' : '')}
        onClick={() => onSelectSubject('all')}
      >
        <ListTodo size={19} /> Visão geral <span>{data.tasks.length}</span>
      </button>
      <div className="subject-heading">
        <p className="eyebrow">MATÉRIAS</p>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Adicionar matéria"
          onClick={onToggleSubjectForm}
        >
          <Plus />
        </Button>
      </div>
      {data.subjects.map((s) => (
        <button
          key={s.id}
          className={'nav-item ' + (subject === s.id ? 'active' : '')}
          onClick={() => onSelectSubject(s.id)}
        >
          <span className="dot" style={{ background: s.color }} />
          {s.name}
          <span>{data.tasks.filter((t) => t.subject === s.id && !t.done).length}</span>
        </button>
      ))}
      {showSubjectForm && (
        <form className="subject-form" onSubmit={onAddSubject}>
          <label htmlFor="new-subject">Nome da matéria</label>
          <Input
            id="new-subject"
            value={newSubject}
            onChange={(e) => onNewSubjectChange(e.target.value)}
            maxLength={50}
            required
            autoFocus
            placeholder="Ex.: Lógica de programação"
          />
          <Button type="submit" disabled={!ready}>
            Adicionar
          </Button>
        </form>
      )}
      <div className="sidebar-note">
        <GraduationCap size={25} />
        <strong>Um passo de cada vez.</strong>
        <p>Seu próximo aprendizado começa com uma pequena tarefa.</p>
      </div>
      <p className="local-note">
        Salvo neste navegador.
        <br />
        Seus estudos ficam neste dispositivo.
      </p>
    </aside>
  );
}
