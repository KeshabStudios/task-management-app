import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { GripVertical, Pencil, Trash2, CalendarDays } from "lucide-react";
import { format, isPast, isToday } from "date-fns";
import type { Task } from "@/types";
import { PRIORITY_LABELS, PRIORITY_COLORS, getCategoryLabel, getCategoryColor } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onClick: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
}

export function TaskCard({ task, onEdit, onDelete, onClick, onToggleComplete }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: { type: "task", task },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const dueDate = task.dueDate ? new Date(task.dueDate + "T00:00:00") : null;
  const isOverdue = dueDate && isPast(dueDate) && !isToday(dueDate) && task.status !== "done";
  const isDueToday = dueDate && isToday(dueDate) && task.status !== "done";

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isDragging ? 0.5 : 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        <Card
          className={cn(
            "group cursor-pointer transition-shadow hover:shadow-md border-l-4",
            task.priority === "urgent" && "border-l-rose-500",
            task.priority === "high" && "border-l-orange-500",
            task.priority === "medium" && "border-l-amber-500",
            task.priority === "low" && "border-l-emerald-500",
            isDragging && "shadow-lg",
          )}
          onClick={() => onClick(task)}
        >
          <CardContent className="p-3">
            <div className="flex items-start gap-2">
              <button
                className="mt-0.5 cursor-grab active:cursor-grabbing touch-none opacity-0 group-hover:opacity-100 transition-opacity"
                {...listeners}
                onClick={(e) => e.stopPropagation()}
              >
                <GripVertical className="h-4 w-4 text-muted-foreground" />
              </button>

              <div className="flex items-start gap-2 flex-1 min-w-0">
                <Checkbox
                  checked={task.status === "done"}
                  onCheckedChange={() => onToggleComplete(task)}
                  onClick={(e) => e.stopPropagation()}
                  className={cn(
                    "mt-0.5 shrink-0",
                    task.status === "done" && "text-emerald-600 border-emerald-500",
                  )}
                />
                <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm leading-tight mb-1.5 truncate">
                  {task.title}
                </h3>

                <div className="flex flex-wrap gap-1.5 mb-2">
                  <Badge
                    variant="secondary"
                    className={cn("text-[10px] px-1.5 py-0 h-5", PRIORITY_COLORS[task.priority])}
                  >
                    {PRIORITY_LABELS[task.priority]}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className={cn("text-[10px] px-1.5 py-0 h-5", getCategoryColor(task.category))}
                  >
                    {getCategoryLabel(task.category)}
                  </Badge>
                </div>

                {dueDate && (
                  <span
                    className={cn(
                      "flex items-center gap-1 text-[11px]",
                      isOverdue && "text-rose-600 dark:text-rose-400 font-medium",
                      isDueToday && "text-amber-600 dark:text-amber-400 font-medium",
                      !isOverdue && !isDueToday && "text-muted-foreground",
                    )}
                  >
                    <CalendarDays className="h-3 w-3" />
                    {isToday(dueDate) ? "Today" : format(dueDate, "MMM d")}
                  </span>
                )}
              </div>
            </div>

              <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(task);
                  }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-destructive hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(task);
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
