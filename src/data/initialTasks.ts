import type { Task } from '../types';

// Baseline completed/total tasks from earlier this week so Weekly Progress starts at 78% (7/9)
// and dynamically recalculates as today's tasks are toggled or added.
export const WEEKLY_HISTORY_COMPLETED = 4;
export const WEEKLY_HISTORY_TOTAL = 4;

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Read 20 Pages',
    category: 'personal',
    dueLabel: 'Today',
    completed: false,
    createdAt: 1
  },
  {
    id: 'task-2',
    title: 'Wash Dishes',
    category: 'home',
    dueLabel: 'Today',
    completed: true,
    createdAt: 2
  },
  {
    id: 'task-3',
    title: 'Test iOS Build',
    category: 'development',
    dueLabel: 'Today',
    completed: true,
    createdAt: 3
  },
  {
    id: 'task-4',
    title: 'Water Plants',
    category: 'home',
    dueLabel: 'Today',
    completed: true,
    createdAt: 4
  },
  {
    id: 'task-5',
    title: 'Evening Walk',
    category: 'wellness',
    dueLabel: 'Today',
    completed: false,
    createdAt: 5
  }
];
