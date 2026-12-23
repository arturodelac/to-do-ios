import { CATEGORIES } from '../data/categories';
import type { Task } from '../types';
import { CategoryIcon, CheckIcon } from './Icons';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onSelect: (task: Task) => void;
}

export function TaskCard({ task, onToggle, onSelect }: TaskCardProps) {
  const category = CATEGORIES[task.category];

  return (
    <article
      className={`task-card ${task.completed ? 'is-completed' : ''}`}
      style={{ backgroundColor: category.cardBg }}
      onClick={() => onSelect(task)}
    >
      <div className="task-card-top">
        <div className="task-category">
          <span className="task-category-icon">
            <CategoryIcon category={task.category} size={17} />
          </span>
          <span className="task-category-label">{category.label}</span>
        </div>

        <button
          type="button"
          className={`task-checkbox ${task.completed ? 'checked' : ''}`}
          aria-label={
            task.completed
              ? `Mark "${task.title}" as incomplete`
              : `Mark "${task.title}" as complete`
          }
          aria-pressed={task.completed}
          onClick={(e) => {
            e.stopPropagation();
            onToggle(task.id);
          }}
        >
          {task.completed && <CheckIcon size={14} />}
        </button>
      </div>

      <div className="task-card-bottom">
        <h3 className="task-title">{task.title}</h3>
        <p className="task-due">Due date: {task.dueLabel}</p>
      </div>
    </article>
  );
}
