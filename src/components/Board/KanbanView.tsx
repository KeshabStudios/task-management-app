import { useState, useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core";
import {
  closestCorners,
  pointerWithin,
  rectIntersection,
  CollisionDetection,
} from "@dnd-kit/core";
import { Column } from "./Column";
import { TaskCard } from "./TaskCard";
import type { Task, TaskStatus } from "@/types";

interface KanbanViewProps {
  tasks: Task[];
  onUpdateStatus: (taskId: string, newStatus: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onClick: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
  onAddTask: (status: TaskStatus) => void;
}

const columns: TaskStatus[] = ["todo", "in-progress", "done"];

const customCollisionDetection: CollisionDetection = (args) => {
  // First check for pointer within droppables
  const pointerCollisions = pointerWithin(args);
  if (pointerCollisions.length > 0) {
    return pointerCollisions;
  }
  // Fall back to corner intersection
  return rectIntersection(args);
};

export function KanbanView({
  tasks,
  onUpdateStatus,
  onEdit,
  onDelete,
  onClick,
  onToggleComplete,
  onAddTask,
}: KanbanViewProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  const getTasksByStatus = useCallback(
    (status: TaskStatus) => tasks.filter((t) => t.status === status),
    [tasks],
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const task = event.active.data.current?.task as Task | undefined;
    if (task) setActiveTask(task);
  }, []);

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event;
      if (!over) return;

      const activeId = active.id as string;
      const overId = over.id as string;

      // Find which column the active task is from
      const activeTaskData = active.data.current?.task as Task | undefined;
      if (!activeTaskData) return;

      const activeStatus = activeTaskData.status;

      // Determine the target status
      let targetStatus: TaskStatus | null = null;

      if (overId.startsWith("column-")) {
        targetStatus = overId.replace("column-", "") as TaskStatus;
      } else {
        // Over a task card - find its status
        const overTask = tasks.find((t) => t.id === overId);
        if (overTask) {
          targetStatus = overTask.status;
        }
      }

      if (targetStatus && targetStatus !== activeStatus) {
        onUpdateStatus(activeId, targetStatus);
      }
    },
    [tasks, onUpdateStatus],
  );

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    setActiveTask(null);
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // If dropped on a column
    if (overId.startsWith("column-")) {
      const targetStatus = overId.replace("column-", "") as TaskStatus;
      const activeTaskData = active.data.current?.task as Task | undefined;
      if (activeTaskData && activeTaskData.status !== targetStatus) {
        onUpdateStatus(activeId, targetStatus);
      }
    }
  }, [onUpdateStatus]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={customCollisionDetection}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full">
        {columns.map((status) => (
          <Column
            key={status}
            status={status}
            tasks={getTasksByStatus(status)}
            onEdit={onEdit}
            onDelete={onDelete}
            onClick={onClick}
            onToggleComplete={onToggleComplete}
            onAddTask={onAddTask}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask && (
          <div className="rotate-2 opacity-90">
            <TaskCard
              task={activeTask}
              onEdit={() => {}}
              onDelete={() => {}}
              onClick={() => {}}
              onToggleComplete={() => {}}
            />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
