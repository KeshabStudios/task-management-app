import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import type { Task, TaskStatus, TaskPriority } from "@/types";
import { STATUS_LABELS, PRIORITY_LABELS, DEFAULT_CATEGORIES, getCategoryLabel } from "@/types";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, Plus, X } from "lucide-react";

interface TaskFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (task: Omit<Task, "id" | "createdAt">) => void;
  initialData?: Task | null;
  defaultStatus?: TaskStatus;
  customCategories: string[];
  onAddCategory: (category: string) => void;
  onRemoveCategory: (category: string) => void;
}

const defaultForm = (status: TaskStatus) => ({
  title: "",
  description: "",
  status,
  priority: "medium" as TaskPriority,
  category: "other",
  dueDate: "",
});

export function TaskFormModal({
  open,
  onOpenChange,
  onSubmit,
  initialData,
  defaultStatus = "todo",
  customCategories,
  onAddCategory,
  onRemoveCategory,
}: TaskFormModalProps) {
  const [form, setForm] = useState<Omit<Task, "id" | "createdAt">>(defaultForm("todo"));
  const [dateOpen, setDateOpen] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);
  const isEditing = !!initialData;

  useEffect(() => {
    if (open) {
      if (initialData) {
        setForm({
          title: initialData.title,
          description: initialData.description,
          status: initialData.status,
          priority: initialData.priority,
          category: initialData.category,
          dueDate: initialData.dueDate,
        });
      } else {
        setForm(defaultForm(defaultStatus));
      }
      setNewCategory("");
      setShowNewCategoryInput(false);
    }
  }, [open, initialData, defaultStatus]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      category: form.category,
      dueDate: form.dueDate,
    });
    onOpenChange(false);
  };

  const handleAddCustomCategory = () => {
    const cat = newCategory.trim().toLowerCase();
    if (cat && !allCategories.includes(cat)) {
      onAddCategory(cat);
      setForm({ ...form, category: cat });
    }
    setNewCategory("");
    setShowNewCategoryInput(false);
  };

  const allCategories = [...DEFAULT_CATEGORIES, ...customCategories];
  const selectedDate = form.dueDate ? new Date(form.dueDate + "T00:00:00") : undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Task" : "Add New Task"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              placeholder="Task title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Task description (optional)"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) => setForm({ ...form, status: v as TaskStatus })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Priority</Label>
              <Select
                value={form.priority}
                onValueChange={(v) => setForm({ ...form, priority: v as TaskPriority })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <div className="flex gap-2">
              <Select
                value={form.category}
                onValueChange={(v) => setForm({ ...form, category: v })}
              >
                <SelectTrigger className="flex-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {allCategories.map((cat) => (
                    <div key={cat} className="flex items-center gap-1 group">
                      <SelectItem value={cat} className="flex-1">
                        {getCategoryLabel(cat)}
                      </SelectItem>
                      {customCategories.includes(cat) && (
                        <button
                          type="button"
                          className="p-1 opacity-0 group-hover:opacity-100 hover:text-destructive transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveCategory(cat);
                            if (form.category === cat) setForm({ ...form, category: "other" });
                          }}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </SelectContent>
              </Select>
              {!showNewCategoryInput && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="shrink-0"
                  onClick={() => setShowNewCategoryInput(true)}
                  title="Add new category"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              )}
            </div>
            {showNewCategoryInput && (
              <div className="flex gap-2 mt-2">
                <Input
                  placeholder="New category name"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") { e.preventDefault(); handleAddCustomCategory(); }
                    if (e.key === "Escape") setShowNewCategoryInput(false);
                  }}
                  className="h-8 text-sm"
                  autoFocus
                />
                <Button type="button" size="sm" className="h-8" onClick={handleAddCustomCategory}>
                  Add
                </Button>
                <Button type="button" variant="ghost" size="sm" className="h-8" onClick={() => setShowNewCategoryInput(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label>Due Date</Label>
            <Popover open={dateOpen} onOpenChange={setDateOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !form.dueDate && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {form.dueDate ? format(new Date(form.dueDate + "T00:00:00"), "PPP") : "Pick date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => {
                    if (date) {
                      setForm({ ...form, dueDate: format(date, "yyyy-MM-dd") });
                    } else {
                      setForm({ ...form, dueDate: "" });
                    }
                    setDateOpen(false);
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!form.title.trim()}>
              {isEditing ? "Update Task" : "Add Task"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
