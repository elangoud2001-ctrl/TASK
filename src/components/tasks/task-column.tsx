'use client';

import type { Task, Category, Status } from '@/lib/types';
import { TaskCard } from './task-card';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

type TaskColumnProps = {
  status: Status;
  title: string;
  tasks: Task[];
  categories: Category[];
  onUpdateTaskStatus: (taskId: string, newStatus: Status) => void;
  onUpdateTask: (updatedTask: Task) => void;
  onDeleteTask: (taskId: string) => void;
};

export function TaskColumn({
  status,
  title,
  tasks,
  categories,
  onUpdateTaskStatus,
  onUpdateTask,
  onDeleteTask
}: TaskColumnProps) {
  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="text-lg font-semibold">{title}</span>
          <span className="text-sm font-medium bg-muted text-muted-foreground rounded-full px-2 py-0.5">
            {tasks.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 min-h-64">
        {tasks.length > 0 ? (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              categories={categories}
              onUpdateTaskStatus={onUpdateTaskStatus}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 rounded-lg h-full">
            <p>No tasks here.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
