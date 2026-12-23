interface SummaryCardProps {
  completedCount: number;
  totalCount: number;
}

export function SummaryCard({ completedCount, totalCount }: SummaryCardProps) {
  const percent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  const taskWord = completedCount === 1 ? 'Task' : 'Tasks';

  return (
    <section className="summary-card" aria-label="Daily task summary">
      <div className="summary-copy">
        <div className="summary-headline">
          <span className="summary-count">
            {completedCount} {taskWord}
          </span>{' '}
          <span className="summary-done">Done!</span>
        </div>
        <p className="summary-subtitle">
          {totalCount === 0
            ? 'Add a task below to start your day'
            : `You completed ${completedCount}/${totalCount} of today's tasks`}
        </p>
      </div>

      <div
        className="summary-ring"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percent} percent of today's tasks completed`}
      >
        <svg viewBox="0 0 100 100" className="summary-ring-svg">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.28)"
            strokeWidth="10.5"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="10.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="butt"
            transform="rotate(-90 50 50)"
            className="summary-ring-progress"
          />
        </svg>
        <span className="summary-ring-label">{percent}%</span>
      </div>
    </section>
  );
}
