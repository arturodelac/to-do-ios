export type CategoryId = 'personal' | 'home' | 'development' | 'wellness';

export type DueOption = 'Today' | 'Tomorrow' | 'This Week';

export interface Task {
  id: string;
  title: string;
  category: CategoryId;
  dueLabel: DueOption;
  completed: boolean;
  createdAt: number;
}

export interface AppSettings {
  userName: string;
  hapticsEnabled: boolean;
}
