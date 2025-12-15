'use client';

import type { Task, Category, Status } from '@/lib/types';
import { STATUSES } from '@/lib/types';
import { TaskColumn } from './task-column';

type TaskBoardProps = {
  tasks: Task[];
  categories: Category[];
  onUpdateTaskStatus: (taskId: string, newStatus: Status) => void;
  onUpdateTask: (updatedTask: Task) => void;
  onDeleteTask: (taskId: string) => void;
};

export function TaskBoard({ tasks, categories, onUpdateTaskStatus, onUpdateTask, onDeleteTask }: TaskBoardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      {STATUSES.map(statusInfo => (
        <TaskColumn
          key={statusInfo.value}
          status={statusInfo.value}
          title={statusInfo.label}
          tasks={tasks.filter(task => task.status === statusInfo.value)}
          categories={categories}
          onUpdateTaskStatus={onUpdateTaskStatus}
          onUpdateTask={onUpdateTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
}
