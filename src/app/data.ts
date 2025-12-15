import type { Task, Category } from '@/lib/types';

export const initialCategories: Category[] = [
  { id: 'work', name: 'Work' },
  { id: 'personal', name: 'Personal Project' },
  { id: 'home', name: 'Home Errands' },
];

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Design homepage mockups',
    description: 'Create high-fidelity mockups for the new homepage design using Figma. Focus on a clean and modern aesthetic.',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 3)),
    priority: 'high',
    category: 'work',
    status: 'todo',
  },
  {
    id: 'task-2',
    title: 'Develop user authentication',
    description: 'Implement JWT-based authentication for the web app. Include sign-up, sign-in, and sign-out functionality.',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 7)),
    priority: 'high',
    category: 'work',
    status: 'todo',
  },
  {
    id: 'task-3',
    title: 'Setup project repository',
    description: 'Initialize a new Git repository on GitHub and setup a basic CI/CD pipeline using GitHub Actions.',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 1)),
    priority: 'medium',
    category: 'personal',
    status: 'in-progress',
  },
  {
    id: 'task-4',
    title: 'Buy groceries for the week',
    description: 'List: Milk, bread, eggs, cheese, chicken, and fresh vegetables.',
    priority: 'low',
    category: 'home',
    status: 'in-progress',
  },
  {
    id: 'task-5',
    title: 'Review Q3 performance report',
    description: 'Analyze the sales and marketing performance report for the third quarter and prepare a summary for the team meeting.',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 5)),
    priority: 'medium',
    category: 'work',
    status: 'done',
  },
  {
    id: 'task-6',
    title: 'Schedule dentist appointment',
    description: 'Book an annual check-up and cleaning appointment.',
    priority: 'low',
    category: 'home',
    status: 'done',
  },
  {
    id: 'task-7',
    title: 'Refactor legacy API endpoints',
    description: 'Improve performance and readability of old API code, specifically focusing on the /users and /products endpoints.',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 14)),
    priority: 'medium',
    category: 'work',
    status: 'todo',
  },
  {
    id: 'task-8',
    title: 'Water the plants',
    description: 'Indoor and outdoor plants need watering.',
    priority: 'low',
    category: 'home',
    status: 'todo',
  }
];
