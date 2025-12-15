'use client';

import { Folder, Tag, ListFilter } from 'lucide-react';
import type { Category, Priority } from '@/lib/types';
import { PRIORITIES } from '@/lib/types';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { TaskWiseLogo } from '@/components/icons';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type AppSidebarProps = {
  categories: Category[];
  activeCategory: string | null;
  setActiveCategory: (id: string | null) => void;
  activePriority: Priority | null;
  setActivePriority: (priority: Priority | null) => void;
};

export function AppSidebar({
  categories,
  activeCategory,
  setActiveCategory,
  activePriority,
  setActivePriority,
}: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <TaskWiseLogo className="h-6 w-6 text-sidebar-primary" />
          <h1 className="text-xl font-bold tracking-tight text-sidebar-foreground">
            TaskWise
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarGroup>
            <SidebarGroupLabel className="flex items-center gap-2">
              <Folder /> Categories
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => setActiveCategory(null)}
                  isActive={activeCategory === null}
                  className="w-full"
                >
                  All Tasks
                </SidebarMenuButton>
              </SidebarMenuItem>
              {categories.map(category => (
                <SidebarMenuItem key={category.id}>
                  <SidebarMenuButton
                    onClick={() => setActiveCategory(category.id)}
                    isActive={activeCategory === category.id}
                    className="w-full"
                  >
                    {category.name}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel className="flex items-center gap-2">
              <ListFilter /> Filters
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="flex flex-col gap-2 p-2">
                <label className="text-sm font-medium text-sidebar-foreground/70 flex items-center gap-2">
                  <Tag className="h-4 w-4" /> Priority
                </label>
                <Select
                  value={activePriority || 'all'}
                  onValueChange={value =>
                    setActivePriority(value === 'all' ? null : (value as Priority))
                  }
                >
                  <SelectTrigger className="w-full bg-sidebar-background border-sidebar-border">
                    <SelectValue placeholder="Filter by priority..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    {PRIORITIES.map(p => (
                      <SelectItem key={p.value} value={p.value}>
                        {p.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
