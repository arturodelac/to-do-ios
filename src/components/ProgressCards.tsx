interface ProgressCardsProps {
  completedToday: number;
  totalToday: number;
  weeklyPercent: number;
  remainingToday: number;
}

export function ProgressCards({
  completedToday,
  totalToday,
  weeklyPercent,
  remainingToday
}: ProgressCardsProps) {
  return (
    <div className="horizontal-strip progress-strip" role="list">
      <div className="progress-card progress-card--primary" role="listitem">
        <div className="progress-value">
          <span className="progress-big">{completedToday}</span>
          <span className="progress-sub">/{totalToday}</span>
        </div>
        <p className="progress-caption">Tasks completed today</p>
      </div>

      <div className="progress-card progress-card--mint" role="listitem">
        <div className="progress-value">
          <span className="progress-big">{weeklyPercent}%</span>
        </div>
        <p className="progress-caption">Weekly completion</p>
      </div>

      <div className="progress-card progress-card--warm" role="listitem">
        <div className="progress-value">
          <span className="progress-big">{remainingToday}</span>
        </div>
        <p className="progress-caption">
          {remainingToday === 1 ? 'Task left today' : 'Tasks left today'}
        </p>
      </div>
    </div>
  );
}
