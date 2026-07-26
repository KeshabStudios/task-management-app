import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { TaskCard } from "./TaskCard";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Task, TaskStatus } from "@/types";
import { STATUS_LABELS } from "@/types";
import { cn } from "@/lib/utils";

interface ColumnProps {
  status: TaskStatus;
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onClick: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
  onAddTask: (status: TaskStatus) => void;
}

const columnColors: Record<TaskStatus, string> = {
  "todo": "border-t-sky-500",
  "in-progress": "border-t-amber-500",
  "done": "border-t-emerald-500",
};

export function Column({ status, tasks, onEdit, onDelete, onClick, onToggleComplete, onAddTask }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${status}`,
    data: { type: "column", status },
  });

  const taskIds = tasks.map((t) => t.id);

  return (
    <motion.div
      layout
      className="flex flex-col h-full min-h-[300px]"
      ref={setNodeRef}
    >
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-sm">{STATUS_LABELS[status]}</h3>
          <motion.span
            key={tasks.length}
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full"
          >
            {tasks.length}
          </motion.span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => onAddTask(status)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <Card
        className={cn(
          "flex-1 border-t-4 rounded-lg overflow-hidden",
          columnColors[status],
          isOver && "ring-2 ring-indigo-400 bg-indigo-50 dark:bg-indigo-950/30",
        )}
      >
        <CardContent
          className={cn(
            "p-2 space-y-2 min-h-[200px] transition-colors",
            tasks.length === 0 && "flex items-center justify-center",
          )}
        >
          <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
            <AnimatePresence mode="popLayout">
              {tasks.length === 0 ? (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-muted-foreground text-center py-8"
                >
                  Drop tasks here
                </motion.p>
              ) : (
                tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onClick={onClick}
                    onToggleComplete={onToggleComplete}
                  />
                ))
              )}
            </AnimatePresence>
          </SortableContext>
        </CardContent>
      </Card>
    </motion.div>
  );
}
