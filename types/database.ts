export type ProjectStatus =
  | "idea"
  | "planning"
  | "in_progress"
  | "completed"
  | "archived";

export type TaskPriority = "low" | "medium" | "high";

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: ProjectStatus;
  created_at: string;
  updated_at: string;
}

export interface ProjectTask {
  id: string;
  project_id: string;
  user_id: string;
  title: string;
  description: string | null;
  completed: boolean;
  priority: TaskPriority;
  created_at: string;
  updated_at: string;
}
