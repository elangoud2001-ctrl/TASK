'use client';

import * as React from 'react';
import type { Task, Category, Status, Priority } from '@/lib/types';
import { initialTasks, initialCategories } from '@/app/data';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { TaskBoard } from '@/components/tasks/task-board';
import type { GenerateSmartScheduleOutput } from '@/ai/flows/generate-smart-schedule';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  const [categories, setCategories] = React.useState<Category[]>(initialCategories);
  const [activeCategory, setActiveCategory] = React.useState<string | null>(null);
  const [activePriority, setActivePriority] = React.useState<Priority | null>(null);

  const { toast } = useToast();

  const handleAddTask = (newTaskData: Omit<Task, 'id' | 'status'>) => {
    const newTask: Task = {
      ...newTaskData,
      id: `task-${Date.now()}`,
      status: 'todo',
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(prevTasks =>
      prevTasks.map(task => (task.id === updatedTask.id ? updatedTask : task))
    );
  };
  
  const handleDeleteTask = (taskId: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  const handleUpdateTaskStatus = (taskId: string, newStatus: Status) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };
  
  const handleApplySchedule = (schedule: GenerateSmartScheduleOutput['schedule']) => {
    const updatedTasks = [...tasks];
    let tasksUpdated = 0;

    schedule.forEach(scheduledItem => {
      const taskIndex = updatedTasks.findIndex(t => t.title === scheduledItem.taskTitle);
      if (taskIndex !== -1) {
        updatedTasks[taskIndex] = {
          ...updatedTasks[taskIndex],
          dueDate: new Date(scheduledItem.endTime),
        };
        tasksUpdated++;
      }
    });

    setTasks(updatedTasks);
    toast({
      title: "Schedule Applied",
      description: `${tasksUpdated} tasks have been updated with new due dates.`,
    })
  };

  const filteredTasks = React.useMemo(() => {
    return tasks.filter(task => {
      const categoryMatch = activeCategory ? task.category === activeCategory : true;
      const priorityMatch = activePriority ? task.priority === activePriority : true;
      return categoryMatch && priorityMatch;
    });
  }, [tasks, activeCategory, activePriority]);

  return (
    <SidebarProvider>
      <AppSidebar
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        activePriority={activePriority}
        setActivePriority={setActivePriority}
      />
      <SidebarInset className="flex flex-col min-h-svh">
        <Header 
          onAddTask={handleAddTask} 
          tasks={tasks}
          onApplySchedule={handleApplySchedule}
        />
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <TaskBoard 
            tasks={filteredTasks} 
            categories={categories}
            onUpdateTaskStatus={handleUpdateTaskStatus} 
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
          />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
