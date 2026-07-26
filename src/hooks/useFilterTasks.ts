import { useMemo } from "react";
import type { Task, TaskPriority, TaskStatus, TaskCategory } from "@/types";

export interface FilterState {
  search: string;
  status: TaskStatus | "all";
  priority: TaskPriority | "all";
  category: TaskCategory | "all";
}

export function useFilterTasks(tasks: Task[], filters: FilterState) {
  return useMemo(() => {
    return tasks.filter((task) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (!task.title.toLowerCase().includes(q) && !task.description.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (filters.status !== "all" && task.status !== filters.status) return false;
      if (filters.priority !== "all" && task.priority !== filters.priority) return false;
      if (filters.category !== "all" && task.category !== filters.category) return false;
      return true;
    });
  }, [tasks, filters]);
}
