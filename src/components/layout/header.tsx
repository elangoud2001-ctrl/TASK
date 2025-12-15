'use client';

import Image from 'next/image';
import { BrainCircuit, Plus, User } from 'lucide-react';
import type { Task } from '@/lib/types';
import type { GenerateSmartScheduleOutput } from '@/ai/flows/generate-smart-schedule';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AddTaskDialog } from '@/components/tasks/add-task-dialog';
import { SmartScheduleDialog } from '@/components/tasks/smart-schedule-dialog';
import { TaskWiseLogo } from '@/components/icons';
import { initialCategories } from '@/app/data';
import { SidebarTrigger } from '../ui/sidebar';

type HeaderProps = {
  onAddTask: (task: Omit<Task, 'id' | 'status'>) => void;
  tasks: Task[];
  onApplySchedule: (schedule: GenerateSmartScheduleOutput['schedule']) => void;
};

export function Header({ onAddTask, tasks, onApplySchedule }: HeaderProps) {
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <div className="flex items-center gap-2">
         <SidebarTrigger className="md:hidden" />
        <TaskWiseLogo className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold tracking-tight">TaskWise</h1>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <SmartScheduleDialog tasks={tasks} onApplySchedule={onApplySchedule}>
          <Button variant="outline" size="sm">
            <BrainCircuit className="h-4 w-4 mr-2" />
            Smart Schedule
          </Button>
        </SmartScheduleDialog>
        <AddTaskDialog categories={initialCategories} onSave={onAddTask}>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </AddTaskDialog>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              {userAvatar ? (
                <Image
                  src={userAvatar.imageUrl}
                  alt={userAvatar.description}
                  width={32}
                  height={32}
                  className="rounded-full"
                  data-ai-hint={userAvatar.imageHint}
                />
              ) : (
                <User className="h-5 w-5" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
