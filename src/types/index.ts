export type TaskStatus = "todo" | "in-progress" | "done";
export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type TaskCategory = "work" | "personal" | "study" | "health" | "other";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  category: TaskCategory;
  dueDate: string;
  createdAt: string;
}

export type ViewMode = "kanban" | "list";

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  urgent: "Urgent",
};

export const PRIORITY_COLORS: Record<TaskPriority, string> = {
  low: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  medium: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  high: "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
  urgent: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
};

export const CATEGORY_LABELS: Record<TaskCategory, string> = {
  work: "Work",
  personal: "Personal",
  study: "Study",
  health: "Health",
  other: "Other",
};

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  work: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  personal: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
  study: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300",
  health: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
  other: "bg-slate-100 text-slate-800 dark:bg-slate-900/40 dark:text-slate-300",
};
