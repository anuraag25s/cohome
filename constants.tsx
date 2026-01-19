
import { Category, Member, Responsibility } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Cooking', icon: 'Utensils', color: '#10b981' },
  { id: 'cat-2', name: 'Cleaning', icon: 'Sparkles', color: '#3b82f6' },
  { id: 'cat-3', name: 'Laundry', icon: 'Shirt', color: '#6366f1' },
  { id: 'cat-4', name: 'Groceries & Errands', icon: 'ShoppingBag', color: '#0ea5e9' },
  { id: 'cat-5', name: 'Childcare', icon: 'Baby', color: '#8b5cf6' },
  { id: 'cat-6', name: 'Home Maintenance', icon: 'Hammer', color: '#64748b' },
  { id: 'cat-7', name: 'Planning & Coordination', icon: 'CalendarDays', color: '#059669' },
];

export const INITIAL_MEMBERS: Member[] = [
  { id: 'mem-1', name: 'Sam', avatar: 'https://picsum.photos/seed/sam/200' },
  { id: 'mem-2', name: 'Alex', avatar: 'https://picsum.photos/seed/alex/200' },
];

export const INITIAL_RESPONSIBILITIES: Responsibility[] = [
  {
    id: 'resp-1',
    name: 'Clean the dishes',
    categoryId: 'cat-1',
    frequency: 'Daily',
    type: 'Shared',
    assignedMemberIds: ['mem-1', 'mem-2'],
  },
  {
    id: 'resp-2',
    name: 'Clear out the dishwasher',
    categoryId: 'cat-2',
    frequency: 'Daily',
    type: 'Shared',
    assignedMemberIds: ['mem-1', 'mem-2'],
  },
  {
    id: 'resp-3',
    name: 'Arrange the shoe rack',
    categoryId: 'cat-2',
    frequency: 'Daily',
    type: 'Shared',
    assignedMemberIds: ['mem-1', 'mem-2'],
  },
  {
    id: 'resp-4',
    name: 'Take out the trash',
    categoryId: 'cat-2',
    frequency: 'Every Other Day',
    type: 'Shared',
    assignedMemberIds: ['mem-1', 'mem-2'],
  },
  {
    id: 'resp-5',
    name: 'Clean the bathroom',
    categoryId: 'cat-2',
    frequency: 'Weekly',
    type: 'Shared',
    assignedMemberIds: ['mem-1', 'mem-2'],
  },
  {
    id: 'resp-6',
    name: 'Vacuum the house',
    categoryId: 'cat-2',
    frequency: 'Weekly',
    type: 'Shared',
    assignedMemberIds: ['mem-1', 'mem-2'],
  },
  {
    id: 'resp-7',
    name: 'Fold laundry',
    categoryId: 'cat-3',
    frequency: 'Weekly',
    type: 'Personal',
    assignedMemberIds: ['mem-1'],
  },
  {
    id: 'resp-8',
    name: 'Personal closet organization',
    categoryId: 'cat-2',
    frequency: 'Monthly',
    type: 'Personal',
    assignedMemberIds: ['mem-1'],
  }
];

export const REFLECTION_PROMPT = `
You are a neutral household coach. Based on the following summary of shared household work distribution, provide a thoughtful reflection that fosters clarity and balance. 
Focus on visibility rather than evaluation. Use a calm, respectful tone.
Data summary:
\${summary}
`;
