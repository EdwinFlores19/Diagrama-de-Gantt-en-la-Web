export type TaskStatus = 'Pendiente' | 'En Progreso' | 'Completada' | 'En Pausa';

export interface Assignee {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface Task {
  id: string;
  name: string;
  startDate: string; // ISO 8601 format: YYYY-MM-DD
  endDate: string;   // ISO 8601 format: YYYY-MM-DD
  status: TaskStatus;
  progress: number; // 0 to 100
  assignee?: Assignee;
  cost?: number;
  effort?: number; // in hours
  parentId?: string | null;
  isPhase: boolean;
}

export interface GanttData {
  tasks: Task[];
}
