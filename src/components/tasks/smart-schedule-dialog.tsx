'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import {
  generateSmartSchedule,
  type GenerateSmartScheduleInput,
  type GenerateSmartScheduleOutput,
} from '@/ai/flows/generate-smart-schedule';
import type { Task } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { format } from 'date-fns';

const scheduleSchema = z.object({
  userType: z.string().min(1, 'Please select a user type.'),
});

type ScheduleFormData = z.infer<typeof scheduleSchema>;

type SmartScheduleDialogProps = {
  tasks: Task[];
  onApplySchedule: (schedule: GenerateSmartScheduleOutput['schedule']) => void;
  children: React.ReactNode;
};

export function SmartScheduleDialog({ tasks, onApplySchedule, children }: SmartScheduleDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [schedule, setSchedule] = React.useState<GenerateSmartScheduleOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<ScheduleFormData>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: {
      userType: 'professional',
    },
  });

  const onSubmit = async (data: ScheduleFormData) => {
    setIsLoading(true);
    setSchedule(null);
    try {
      const availableTasks = tasks.filter(t => t.status !== 'done');
      if (availableTasks.length === 0) {
        toast({
          title: "No Tasks to Schedule",
          description: "You don't have any pending tasks to schedule.",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }
      
      const input: GenerateSmartScheduleInput = {
        tasks: availableTasks.map(t => ({
          title: t.title,
          description: t.description || '',
          dueDate: t.dueDate?.toISOString(),
          priority: t.priority,
          category: t.category,
        })),
        userType: data.userType,
      };
      const result = await generateSmartSchedule(input);
      setSchedule(result);
    } catch (error) {
      console.error('Error generating smart schedule:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate a smart schedule. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = () => {
    if (schedule) {
      onApplySchedule(schedule.schedule);
      setIsOpen(false);
    }
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // Reset state when dialog closes
      setSchedule(null);
      setIsLoading(false);
      form.reset();
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md md:sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Generate Smart Schedule</DialogTitle>
          <DialogDescription>
            Let AI create an optimized schedule for your tasks based on priority and availability.
          </DialogDescription>
        </DialogHeader>
        
        {!schedule && (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="userType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>I am a...</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="professional">Professional</SelectItem>
                          <SelectItem value="student">Student</SelectItem>
                          <SelectItem value="freelancer">Freelancer</SelectItem>
                          <SelectItem value="parent">Parent</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                    <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Generating...' : 'Generate Schedule'}
                    </Button>
                </DialogFooter>
              </form>
            </Form>
        )}

        {isLoading && (
            <div className="space-y-2 mt-4">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
            </div>
        )}

        {schedule && (
            <div className='mt-4'>
                <h3 className="font-semibold mb-2">Proposed Schedule</h3>
                 <div className="max-h-64 overflow-auto border rounded-md">
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Task</TableHead>
                            <TableHead>Start Time</TableHead>
                            <TableHead>End Time</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {schedule.schedule.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell className="font-medium">{item.taskTitle}</TableCell>
                                <TableCell>{format(new Date(item.startTime), 'MMM d, h:mm a')}</TableCell>
                                <TableCell>{format(new Date(item.endTime), 'MMM d, h:mm a')}</TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                <DialogFooter className="mt-4">
                    <Button variant="ghost" onClick={() => setSchedule(null)}>Back</Button>
                    <Button onClick={handleApply}>Apply Schedule</Button>
                </DialogFooter>
            </div>
        )}

      </DialogContent>
    </Dialog>
  );
}
