export interface Task {
  id: string;
  title: string;
  description: string;
  subject: string;
  dueDate: string;
  status: 'pending' | 'completed';
  createdAt: string;
}
