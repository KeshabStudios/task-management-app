import { motion } from "framer-motion";
import { TableCell, TableRow as Row } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";
import { STATUS_LABELS, PRIORITY_LABELS, PRIORITY_COLORS, getCategoryLabel, getCategoryColor } from "@/types";

interface TableRowProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onClick: (task: Task) => void;
}

export function TableRow({ task, onEdit, onDelete, onClick }: TableRowProps) {
  return (
    <motion.tr
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2 }}
      className="cursor-pointer hover:bg-muted/50 transition-colors border-b"
      onClick={() => onClick(task)}
    >
      <TableCell className="font-medium">{task.title}</TableCell>
      <TableCell>
        <Badge variant="outline" className="text-xs">
          {STATUS_LABELS[task.status]}
        </Badge>
      </TableCell>
      <TableCell>
        <Badge variant="secondary" className={cn("text-xs", PRIORITY_COLORS[task.priority])}>
          {PRIORITY_LABELS[task.priority]}
        </Badge>
      </TableCell>
      <TableCell>
        <Badge variant="secondary" className={cn("text-xs", getCategoryColor(task.category))}>
          {getCategoryLabel(task.category)}
        </Badge>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {task.dueDate ? format(new Date(task.dueDate + "T00:00:00"), "MMM d, yyyy") : "—"}
      </TableCell>
      <TableCell>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task);
            }}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task);
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </motion.tr>
  );
}
