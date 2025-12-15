'use client';

import { format, formatDistanceToNow } from 'date-fns';
import { Calendar, Tag, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Task, Category, Status } from '@/lib/types';
import { STATUSES } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { AddTaskDialog } from './add-task-dialog';

type TaskCardProps = {
  task: Task;
  categories: Category[];
  onUpdateTaskStatus: (taskId: string, newStatus: Status) => void;
  onUpdateTask: (updatedTask: Task) => void;
  onDeleteTask: (taskId: string) => void;
};

const priorityStyles: { [key in Task['priority']]: string } = {
  high: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-200 dark:border-red-800',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-200 dark:border-yellow-800',
  low: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-200 dark:border-green-800',
};

export function TaskCard({ task, categories, onUpdateTaskStatus, onUpdateTask, onDeleteTask }: TaskCardProps) {
  const category = categories.find(c => c.id === task.category);

  return (
    <Card className="hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <CardTitle className="text-base font-semibold leading-none tracking-tight">
          {task.title}
        </CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-1 rounded-md hover:bg-accent -mt-2 -mr-2">
              <MoreVertical className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <AddTaskDialog task={task} categories={categories} onSave={onUpdateTask} triggerType="menuitem">
                <Edit className="mr-2 h-4 w-4" />
                <span>Edit</span>
            </AddTaskDialog>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Change Status</DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  {STATUSES.map(statusInfo => (
                    <DropdownMenuItem
                      key={statusInfo.value}
                      disabled={task.status === statusInfo.value}
                      onClick={() => onUpdateTaskStatus(task.id, statusInfo.value)}
                    >
                      {statusInfo.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => onDeleteTask(task.id)}>
              <Trash2 className="mr-2 h-4 w-4" />
              <span>Delete</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        {task.description && (
          <p className="text-sm text-muted-foreground mb-4">{task.description}</p>
        )}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <Badge
              variant="outline"
              className={cn('capitalize', priorityStyles[task.priority])}
            >
              {task.priority}
            </Badge>
            {category && (
              <div className="flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5" />
                <span>{category.name}</span>
              </div>
            )}
          </div>
          {task.dueDate && (
            <div className="flex items-center gap-1.5" title={format(task.dueDate, 'PPP')}>
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDistanceToNow(task.dueDate, { addSuffix: true })}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
