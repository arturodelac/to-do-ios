import { useEffect, useMemo, useRef, useState } from 'react';
import { PlusIcon, SettingsIcon } from './components/Icons';
import { ProgressCards } from './components/ProgressCards';
import { SettingsSheet } from './components/SettingsSheet';
import { SummaryCard } from './components/SummaryCard';
import { TaskCard } from './components/TaskCard';
import { TaskSheet } from './components/TaskSheet';
import {
  INITIAL_TASKS,
  WEEKLY_HISTORY_COMPLETED,
  WEEKLY_HISTORY_TOTAL
} from './data/initialTasks';
import type { AppSettings, CategoryId, DueOption, Task } from './types';
import { initNativeUI, triggerHaptic } from './utils/native';

const TASKS_STORAGE_KEY = 'todo-ios.tasks.v1';
const SETTINGS_STORAGE_KEY = 'todo-ios.settings.v1';

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!raw) return INITIAL_TASKS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Fallback to initial tasks
  }
  return INITIAL_TASKS;
}

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { userName: '', hapticsEnabled: true };
    const parsed = JSON.parse(raw);
    return {
      userName: typeof parsed.userName === 'string' ? parsed.userName : '',
      hapticsEnabled:
        typeof parsed.hapticsEnabled === 'boolean' ? parsed.hapticsEnabled : true
    };
  } catch {
    return { userName: '', hapticsEnabled: true };
  }
}

function formatTodayDate(): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  }).format(new Date());
}

export function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [settings, setSettings] = useState<AppSettings>(loadSettings);
  const [isTaskSheetOpen, setIsTaskSheetOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const tasksStripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    void initNativeUI();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  const todayDateLabel = useMemo(() => formatTodayDate(), []);

  const stats = useMemo(() => {
    const todayTasks = tasks.filter((t) => t.dueLabel === 'Today');
    const todayTotal = todayTasks.length;
    const todayCompleted = todayTasks.filter((t) => t.completed).length;
    const todayRemaining = todayTotal - todayCompleted;

    const allCompleted = tasks.filter((t) => t.completed).length;
    const weeklyTotal = tasks.length + WEEKLY_HISTORY_TOTAL;
    const weeklyCompleted = allCompleted + WEEKLY_HISTORY_COMPLETED;
    const weeklyPercent =
      weeklyTotal > 0 ? Math.round((weeklyCompleted / weeklyTotal) * 100) : 0;

    return {
      todayTotal,
      todayCompleted,
      todayRemaining,
      allCompleted,
      weeklyPercent
    };
  }, [tasks]);

  const handleToggleTask = (id: string) => {
    void triggerHaptic(settings.hapticsEnabled, 'light');
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleSaveTask = (data: {
    id?: string;
    title: string;
    category: CategoryId;
    dueLabel: DueOption;
    completed: boolean;
  }) => {
    void triggerHaptic(settings.hapticsEnabled, 'medium');
    if (data.id) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === data.id
            ? {
                ...task,
                title: data.title,
                category: data.category,
                dueLabel: data.dueLabel,
                completed: data.completed
              }
            : task
        )
      );
      return;
    }

    const nextTask: Task = {
      id: `task-${Date.now()}`,
      title: data.title,
      category: data.category,
      dueLabel: data.dueLabel,
      completed: false,
      createdAt: Date.now()
    };
    setTasks((prev) => [nextTask, ...prev]);
    tasksStripRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  const handleDeleteTask = (id: string) => {
    void triggerHaptic(settings.hapticsEnabled, 'medium');
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    void triggerHaptic(settings.hapticsEnabled, 'medium');
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const handleResetDemo = () => {
    void triggerHaptic(settings.hapticsEnabled, 'medium');
    setTasks(INITIAL_TASKS);
  };

  const openNewTask = () => {
    setEditingTask(null);
    setIsTaskSheetOpen(true);
  };

  const openEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskSheetOpen(true);
  };

  const greetingText = settings.userName.trim()
    ? `Welcome, ${settings.userName.trim()}`
    : 'Welcome,';

  return (
    <div className="app-shell">
      <main className="app-screen">
        <header className="app-header">
          <div className="header-greeting">
            <h1 className="welcome-title">{greetingText}</h1>
            <p className="date-subtitle">{todayDateLabel}</p>
          </div>
          <button
            type="button"
            className="settings-btn"
            aria-label="Open settings"
            onClick={() => setIsSettingsOpen(true)}
          >
            <SettingsIcon size={24} />
          </button>
        </header>

        <SummaryCard
          completedCount={stats.todayCompleted}
          totalCount={stats.todayTotal}
        />

        <section className="content-section" aria-labelledby="my-tasks-heading">
          <div className="section-header">
            <h2 id="my-tasks-heading" className="section-title">
              My Tasks
            </h2>
            <button
              type="button"
              className="add-task-pill"
              onClick={openNewTask}
            >
              <PlusIcon size={14} />
              <span>Add Task</span>
            </button>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-state">
              <p>You&apos;re all caught up.</p>
              <button
                type="button"
                className="btn-primary btn-compact"
                onClick={openNewTask}
              >
                Create your first task
              </button>
            </div>
          ) : (
            <div ref={tasksStripRef} className="horizontal-strip tasks-strip">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={handleToggleTask}
                  onSelect={openEditTask}
                />
              ))}
            </div>
          )}
        </section>

        <section className="content-section" aria-labelledby="progress-heading">
          <div className="section-header">
            <h2 id="progress-heading" className="section-title">
              Progress
            </h2>
          </div>

          <ProgressCards
            completedToday={stats.todayCompleted}
            totalToday={stats.todayTotal}
            weeklyPercent={stats.weeklyPercent}
            remainingToday={stats.todayRemaining}
          />
        </section>
      </main>

      <TaskSheet
        isOpen={isTaskSheetOpen}
        editingTask={editingTask}
        onClose={() => setIsTaskSheetOpen(false)}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />

      <SettingsSheet
        isOpen={isSettingsOpen}
        settings={settings}
        completedCount={stats.allCompleted}
        onClose={() => setIsSettingsOpen(false)}
        onUpdateSettings={setSettings}
        onClearCompleted={handleClearCompleted}
        onResetDemo={handleResetDemo}
      />
    </div>
  );
}

export default App;
