import { useState, useCallback, useEffect, useRef } from "react";
import { toast } from "sonner";
import { Header } from "@/components/Header/Header";
import { KanbanView } from "@/components/Board/KanbanView";
import { ListView } from "@/components/ListView/ListView";
import { TaskFormModal } from "@/components/Modals/TaskFormModal";
import { ConfirmModal } from "@/components/Modals/ConfirmModal";
import { TaskDetailModal } from "@/components/Modals/TaskDetailModal";
import { OnboardingTutorial } from "@/components/OnboardingTutorial";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useFilterTasks, type FilterState } from "@/hooks/useFilterTasks";
import { sampleTasks } from "@/data/sampleTasks";
import type { Task, TaskStatus, ViewMode } from "@/types";
import { format, isPast, isToday, parseISO } from "date-fns";

export function TaskApp() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("taskflow-tasks", sampleTasks);
  const [customCategories, setCustomCategories] = useLocalStorage<string[]>("taskflow-custom-categories", []);
  const [viewMode, setViewMode] = useState<ViewMode>("kanban");
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: "all",
    priority: "all",
    category: "all",
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Modal states
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);
  const [detailTask, setDetailTask] = useState<Task | null>(null);
  const [addStatus, setAddStatus] = useState<TaskStatus>("todo");

  const filteredTasks = useFilterTasks(tasks, filters);

  // Tutorial state
  const [tutorialDone, setTutorialDone] = useLocalStorage("taskflow-tutorial-done", false);
  const [tutorialOpen, setTutorialOpen] = useState(!tutorialDone);

  // Due date reminders
  const dueReminders = (() => {
    const now = new Date();
    let today = 0;
    let overdue = 0;
    for (const task of tasks) {
      if (!task.dueDate || task.status === "done") continue;
      const due = new Date(task.dueDate + "T00:00:00");
      if (isToday(due)) today++;
      else if (isPast(due)) overdue++;
    }
    return { today, overdue };
  })();

  // Show due-date toast on mount
  useEffect(() => {
    if (dueReminders.today > 0 || dueReminders.overdue > 0) {
      const msgs: string[] = [];
      if (dueReminders.overdue > 0) msgs.push(`${dueReminders.overdue} task${dueReminders.overdue > 1 ? "s" : ""} overdue`);
      if (dueReminders.today > 0) msgs.push(`${dueReminders.today} task${dueReminders.today > 1 ? "s" : ""} due today`);
      toast(msgs.join(" · "), {
        icon: "⏰",
        description: "Check your task board",
        duration: 5000,
      });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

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
      toast.success("Task created", { description: `"${newTask.title}" has been added.` });
    },
    [setTasks, generateId],
  );

  const handleEditTask = useCallback(
    (data: Omit<Task, "id" | "createdAt">) => {
      if (!editingTask) return;
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? { ...t, ...data } : t)),
      );
      toast.success("Task updated", { description: `"${data.title}" has been updated.` });
    },
    [editingTask, setTasks],
  );

  const handleDeleteTask = useCallback(() => {
    if (!deleteTarget) return;
    setTasks((prev) => prev.filter((t) => t.id !== deleteTarget.id));
    toast.success("Task deleted", { description: `"${deleteTarget.title}" has been removed.` });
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

  const handleToggleComplete = useCallback(
    (task: Task) => {
      const newStatus = task.status === "done" ? "todo" : "done";
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t)),
      );
      if (newStatus === "done") {
        toast.success("Task completed 🎉", { description: `"${task.title}" is now done.` });
      }
    },
    [setTasks],
  );

  // Export JSON
  const handleExportJSON = useCallback(() => {
    const data = JSON.stringify(tasks, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `taskflow-backup-${format(new Date(), "yyyy-MM-dd")}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Tasks exported", { description: "JSON backup downloaded." });
  }, [tasks]);

  // Import JSON
  const handleImportJSON = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleOpenHelp = useCallback(() => {
    setTutorialDone(false);
    setTutorialOpen(true);
  }, [setTutorialDone]);

  const handleCloseTutorial = useCallback(() => {
    setTutorialOpen(false);
    setTutorialDone(true);
  }, [setTutorialDone]);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target?.result as string) as Task[];
          if (!Array.isArray(imported)) throw new Error("Invalid format");
          setTasks(imported);
          toast.success("Tasks imported", {
            description: `${imported.length} task${imported.length !== 1 ? "s" : ""} loaded.`,
          });
        } catch {
          toast.error("Import failed", { description: "The file format is invalid." });
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    },
    [setTasks],
  );

  // Custom categories
  const handleAddCategory = useCallback(
    (category: string) => {
      setCustomCategories((prev) => [...new Set([...prev, category])]);
    },
    [setCustomCategories],
  );

  const handleRemoveCategory = useCallback(
    (category: string) => {
      setCustomCategories((prev) => prev.filter((c) => c !== category));
      // Reset tasks with this category to "other"
      setTasks((prev) =>
        prev.map((t) => (t.category === category ? { ...t, category: "other" } : t)),
      );
    },
    [setCustomCategories, setTasks],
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
        onExportJSON={handleExportJSON}
        onImportJSON={handleImportJSON}
        onHelp={handleOpenHelp}
        taskCount={filteredTasks.length}
        dueReminders={dueReminders}
        customCategories={customCategories}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        className="hidden"
        onChange={handleFileChange}
      />

      <main className="flex-1 overflow-auto p-4">
        {viewMode === "kanban" ? (
          <KanbanView
            tasks={filteredTasks}
            onUpdateStatus={handleUpdateStatus}
            onEdit={openEditModal}
            onDelete={openDeleteConfirm}
            onClick={openDetail}
            onToggleComplete={handleToggleComplete}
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
        customCategories={customCategories}
        onAddCategory={handleAddCategory}
        onRemoveCategory={handleRemoveCategory}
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

      <OnboardingTutorial open={tutorialOpen} onClose={handleCloseTutorial} />
    </div>
  );
}
