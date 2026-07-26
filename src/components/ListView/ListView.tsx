import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableRow as TaskTableRow } from "./TableRow";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import type { Task, TaskPriority, TaskStatus } from "@/types";

type SortField = "title" | "priority" | "dueDate" | "status";
type SortDir = "asc" | "desc";

interface ListViewProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onClick: (task: Task) => void;
}

const priorityOrder: Record<TaskPriority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

const statusOrder: Record<TaskStatus, number> = {
  todo: 0,
  "in-progress": 1,
  done: 2,
};

export function ListView({ tasks, onEdit, onDelete, onClick }: ListViewProps) {
  const [sortField, setSortField] = useState<SortField>("dueDate");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const sorted = [...tasks].sort((a, b) => {
    let cmp = 0;
    switch (sortField) {
      case "title":
        cmp = a.title.localeCompare(b.title);
        break;
      case "priority":
        cmp = priorityOrder[a.priority] - priorityOrder[b.priority];
        break;
      case "dueDate":
        if (!a.dueDate && !b.dueDate) cmp = 0;
        else if (!a.dueDate) cmp = 1;
        else if (!b.dueDate) cmp = -1;
        else cmp = a.dueDate.localeCompare(b.dueDate);
        break;
      case "status":
        cmp = statusOrder[a.status] - statusOrder[b.status];
        break;
    }
    return sortDir === "asc" ? cmp : -cmp;
  });

  const SortHeader = ({ field, label }: { field: SortField; label: string }) => (
    <TableHead>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 -ml-3 gap-1 font-medium"
        onClick={() => handleSort(field)}
      >
        {label}
        <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
      </Button>
    </TableHead>
  );

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p>No tasks match your filters.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <SortHeader field="title" label="Title" />
            <SortHeader field="status" label="Status" />
            <SortHeader field="priority" label="Priority" />
            <TableHead>Category</TableHead>
            <SortHeader field="dueDate" label="Due Date" />
            <TableHead className="w-[80px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence mode="popLayout">
            {sorted.map((task) => (
              <TaskTableRow
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onClick={onClick}
              />
            ))}
          </AnimatePresence>
        </TableBody>
      </Table>
    </div>
  );
}
