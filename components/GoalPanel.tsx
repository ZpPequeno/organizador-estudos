import { ArrowUpRight, Target } from 'lucide-react';
import { Input } from '@/components/ui/input';

type GoalPanelProps = {
  done: number;
  goal: number;
  percent: number;
  onGoalChange: (value: number) => void;
};

export default function GoalPanel({ done, goal, percent, onGoalChange }: GoalPanelProps) {
  return (
    <aside className="right-column">
      <section className="goal-card">
        <div className="section-title">
          <h2>Sua próxima meta</h2>
          <Target size={21} />
        </div>
        <p>Uma tarefa concluída, um passo adiante.</p>
        <div className="goal-number">
          {done}
          <span> / {goal}</span>
        </div>
        <div
          className="progress"
          role="progressbar"
          aria-label="Progresso da meta"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span style={{ width: percent + '%' }} />
        </div>
        <p className="goal-caption">
          {percent === 100
            ? 'Meta alcançada. Você conseguiu!'
            : `${Math.max(0, goal - done)} tarefas para alcançar sua meta`}
        </p>
        <label htmlFor="goal">Meta de tarefas concluídas</label>
        <Input
          key={goal}
          id="goal"
          type="number"
          min="1"
          max="999"
          defaultValue={goal}
          onBlur={(e) => {
            const n = Number(e.target.value);
            if (Number.isInteger(n) && n >= 1 && n <= 999) onGoalChange(n);
            else e.target.value = String(goal);
          }}
        />
      </section>
      <section className="tip">
        <ArrowUpRight size={23} />
        <p className="eyebrow">APRENDA FAZENDO</p>
        <h3>
          Transforme teoria
          <br />
          em prática.
        </h3>
        <p>
          Depois de estudar um conceito, crie um pequeno exemplo sem copiar. É uma boa
          forma de descobrir o que ficou.
        </p>
      </section>
    </aside>
  );
}
