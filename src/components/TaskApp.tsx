import { useState, useCallback } from "react";
import { Header } from "@/components/Header/Header";
import { KanbanView } from "@/components/Board/KanbanView";
import { ListView } from "@/components/ListView/ListView";
import { TaskFormModal } from "@/components/Modals/TaskFormModal";
import { ConfirmModal } from "@/components/Modals/ConfirmModal";
import { TaskDetailModal } from "@/components/Modals/TaskDetailModal";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useFilterTasks, type FilterState } from "@/hooks/useFilterTasks";
import { sampleTasks } from "@/data/sampleTasks";
import type { Task, TaskStatus, ViewMode } from "@/types";

export function TaskApp() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("taskflow-tasks", sampleTasks);
  const [viewMode, setViewMode] = useState<ViewMode>("kanban");
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: "all",
    priority: "all",
    category: "all",
  });

  // Modal states
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);
  const [detailTask, setDetailTask] = useState<Task | null>(null);
  const [addStatus, setAddStatus] = useState<TaskStatus>("todo");

  const filteredTasks = useFilterTasks(tasks, filters);

  const generateId = useCallback(() => {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }, []);

  const handleAddTask = useCallback(
    (data: Omit<Task, "id" | "createdAt">) => {
      const newTask: Task = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    },
    [setTasks, generateId],
  );

  const handleEditTask = useCallback(
    (data: Omit<Task, "id" | "createdAt">) => {
      if (!editingTask) return;
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? { ...t, ...data } : t)),
      );
    },
    [editingTask, setTasks],
  );

  const handleDeleteTask = useCallback(() => {
    if (!deleteTarget) return;
    setTasks((prev) => prev.filter((t) => t.id !== deleteTarget.id));
    setDeleteTarget(null);
  }, [deleteTarget, setTasks]);

  const handleUpdateStatus = useCallback(
    (taskId: string, newStatus: TaskStatus) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)),
      );
    },
    [setTasks],
  );

  const openAddModal = useCallback((status?: TaskStatus) => {
    setEditingTask(null);
    setAddStatus(status || "todo");
    setFormOpen(true);
  }, []);

  const openEditModal = useCallback((task: Task) => {
    setEditingTask(task);
    setFormOpen(true);
  }, []);

  const openDeleteConfirm = useCallback((task: Task) => {
    setDeleteTarget(task);
  }, []);

  const openDetail = useCallback((task: Task) => {
    setDetailTask(task);
  }, []);

  const handleFormSubmit = useCallback(
    (data: Omit<Task, "id" | "createdAt">) => {
      if (editingTask) {
        handleEditTask(data);
      } else {
        handleAddTask(data);
      }
    },
    [editingTask, handleAddTask, handleEditTask],
  );

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        filters={filters}
        onFilterChange={setFilters}
        onAddTask={() => openAddModal()}
        taskCount={filteredTasks.length}
      />

      <main className="flex-1 overflow-auto p-4">
        {viewMode === "kanban" ? (
          <KanbanView
            tasks={filteredTasks}
            onUpdateStatus={handleUpdateStatus}
            onEdit={openEditModal}
            onDelete={openDeleteConfirm}
            onClick={openDetail}
            onAddTask={openAddModal}
          />
        ) : (
          <ListView
            tasks={filteredTasks}
            onEdit={openEditModal}
            onDelete={openDeleteConfirm}
            onClick={openDetail}
          />
        )}
      </main>

      {/* Modals */}
      <TaskFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={handleFormSubmit}
        initialData={editingTask}
        defaultStatus={addStatus}
      />

      <ConfirmModal
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        onConfirm={handleDeleteTask}
        title="Delete Task"
        description={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
      />

      <TaskDetailModal
        open={!!detailTask}
        onOpenChange={(open) => !open && setDetailTask(null)}
        task={detailTask}
        onEdit={(task) => {
          setDetailTask(null);
          openEditModal(task);
        }}
        onDelete={(task) => {
          setDetailTask(null);
          openDeleteConfirm(task);
        }}
      />
    </div>
  );
}
