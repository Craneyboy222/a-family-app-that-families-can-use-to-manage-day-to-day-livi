/* TypeScript types */
export type UserRole = 'admin' | 'member' | 'guest';

export interface IUser {
  id: number;
  username: string;
  email: string;
  role: UserRole;
}

export interface IFamily {
  id: number;
  name: string;
}

export interface IEvent {
  id: number;
  familyId: number;
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
}

export interface ITask {
  id: number;
  familyId: number;
  title: string;
  description: string;
  assignedTo: number;
  dueDate: Date;
  status: 'pending' | 'completed';
}