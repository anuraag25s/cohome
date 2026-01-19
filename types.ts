
export type Frequency = 'Daily' | 'Every Other Day' | 'Weekly' | 'Monthly' | 'As Needed';
export type ResponsibilityType = 'Shared' | 'Personal';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Member {
  id: string;
  name: string;
  avatar: string;
}

export interface Responsibility {
  id: string;
  name: string;
  categoryId: string;
  frequency: Frequency;
  type: ResponsibilityType;
  assignedMemberIds: string[];
}

export interface CompletionLog {
  id: string;
  responsibilityId: string;
  completedByMemberId: string;
  timestamp: number;
}

export interface HouseholdState {
  members: Member[];
  categories: Category[];
  responsibilities: Responsibility[];
  logs: CompletionLog[];
}
