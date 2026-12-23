import { useEffect, useState, type FormEvent } from 'react';
import { CATEGORY_LIST } from '../data/categories';
import type { CategoryId, DueOption, Task } from '../types';
import { CategoryIcon, CloseIcon, TrashIcon } from './Icons';

interface TaskSheetProps {
  isOpen: boolean;
  editingTask: Task | null;
  onClose: () => void;
  onSave: (data: {
    id?: string;
    title: string;
    category: CategoryId;
    dueLabel: DueOption;
    completed: boolean;
  }) => void;
  onDelete?: (id: string) => void;
}

const DUE_OPTIONS: DueOption[] = ['Today', 'Tomorrow', 'This Week'];

export function TaskSheet({
  isOpen,
  editingTask,
  onClose,
  onSave,
  onDelete
}: TaskSheetProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryId>('personal');
  const [dueLabel, setDueLabel] = useState<DueOption>('Today');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (editingTask) {
      setTitle(editingTask.title);
      setCategory(editingTask.category);
      setDueLabel(editingTask.dueLabel);
      setCompleted(editingTask.completed);
    } else {
      setTitle('');
      setCategory('personal');
      setDueLabel('Today');
      setCompleted(false);
    }
  }, [isOpen, editingTask]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSave({
      id: editingTask?.id,
      title: trimmed,
      category,
      dueLabel,
      completed
    });
    onClose();
  };

  return (
    <div
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={editingTask ? 'Edit task' : 'New task'}
      onClick={onClose}
    >
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-header">
          <h2>{editingTask ? 'Edit Task' : 'New Task'}</h2>
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="sheet-form">
          <label className="field">
            <span className="field-label">Task title</span>
            <input
              type="text"
              className="text-input"
              placeholder="e.g. Wash Dishes"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={60}
              autoFocus
              required
            />
          </label>

          <div className="field">
            <span className="field-label">Category</span>
            <div className="category-grid">
              {CATEGORY_LIST.map((cat) => {
                const selected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`category-option ${selected ? 'selected' : ''}`}
                    style={
                      selected
                        ? {
                            backgroundColor: cat.cardBg,
                            borderColor: cat.accentDark,
                            color: '#FFFFFF'
                          }
                        : undefined
                    }
                    onClick={() => setCategory(cat.id)}
                  >
                    <span
                      className="category-option-dot"
                      style={{ backgroundColor: selected ? 'rgba(255,255,255,0.25)' : cat.cardBg }}
                    >
                      <CategoryIcon category={cat.id} size={15} />
                    </span>
                    <span className="category-option-name">{cat.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field">
            <span className="field-label">Due date</span>
            <div className="pill-group">
              {DUE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`pill-btn ${dueLabel === option ? 'active' : ''}`}
                  onClick={() => setDueLabel(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {editingTask && (
            <label className="toggle-row">
              <span>Completed</span>
              <input
                type="checkbox"
                checked={completed}
                onChange={(e) => setCompleted(e.target.checked)}
              />
            </label>
          )}

          <div className="sheet-actions">
            {editingTask && onDelete && (
              <button
                type="button"
                className="btn-danger"
                onClick={() => {
                  onDelete(editingTask.id);
                  onClose();
                }}
              >
                <TrashIcon size={16} />
                Delete
              </button>
            )}
            <button
              type="submit"
              className="btn-primary"
              disabled={!title.trim()}
            >
              {editingTask ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
