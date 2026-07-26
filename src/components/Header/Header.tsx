import {
  Search, List, Columns, Moon, Sun, Plus, FilterX,
  Download, Upload, Bell, CircleHelp,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useTheme } from "@/components/ThemeProvider";
import type { ViewMode, TaskStatus, TaskPriority } from "@/types";
import { STATUS_LABELS, PRIORITY_LABELS, DEFAULT_CATEGORIES, getCategoryLabel } from "@/types";
import type { FilterState } from "@/hooks/useFilterTasks";

interface HeaderProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onAddTask: () => void;
  onExportJSON: () => void;
  onImportJSON: () => void;
  onHelp: () => void;
  taskCount: number;
  dueReminders: { today: number; overdue: number };
  customCategories: string[];
}

export function Header({
  viewMode,
  onViewModeChange,
  filters,
  onFilterChange,
  onAddTask,
  onExportJSON,
  onImportJSON,
  onHelp,
  taskCount,
  dueReminders,
  customCategories,
}: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  const updateFilter = (key: keyof FilterState, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFilterChange({ search: "", status: "all", priority: "all", category: "all" });
  };

  const hasActiveFilters =
    filters.status !== "all" || filters.priority !== "all" || filters.category !== "all" || filters.search !== "";

  const allCategories = [...DEFAULT_CATEGORIES, ...customCategories];

  return (
    <TooltipProvider>
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Logo */}
            <div className="flex items-center gap-2 shrink-0">
              <img src="/logo.png" alt="TaskFlow" className="w-8 h-8 rounded-lg" />
              <span className="font-bold text-lg hidden sm:inline">TaskFlow</span>
            </div>

            {/* Search */}
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                value={filters.search}
                onChange={(e) => updateFilter("search", e.target.value)}
                className="pl-8 h-9"
              />
            </div>

            {/* Filter dropdowns */}
            <div className="flex items-center gap-2 flex-wrap">
              <Select
                value={filters.status}
                onValueChange={(v) => updateFilter("status", v)}
              >
                <SelectTrigger className="h-9 w-[120px] text-xs">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={filters.priority}
                onValueChange={(v) => updateFilter("priority", v)}
              >
                <SelectTrigger className="h-9 w-[120px] text-xs">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={filters.category}
                onValueChange={(v) => updateFilter("category", v)}
              >
                <SelectTrigger className="h-9 w-[120px] text-xs">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {allCategories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {getCategoryLabel(cat)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {hasActiveFilters && (
                <Button variant="ghost" size="icon" className="h-9 w-9" onClick={clearFilters} title="Clear filters">
                  <FilterX className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-1 ml-auto">
              {/* Due date reminders */}
              {(dueReminders.today > 0 || dueReminders.overdue > 0) && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-9 w-9 relative">
                      <Bell className="h-4 w-4 text-amber-500" />
                      <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        {dueReminders.today + dueReminders.overdue}
                      </span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="text-xs">
                    <p>{dueReminders.overdue > 0 && `${dueReminders.overdue} overdue`}</p>
                    <p>{dueReminders.today > 0 && `${dueReminders.today} due today`}</p>
                  </TooltipContent>
                </Tooltip>
              )}

              <span className="text-xs text-muted-foreground hidden md:inline mr-1">
                {taskCount} task{taskCount !== 1 ? "s" : ""}
              </span>

              {/* View toggle */}
              <Button
                variant={viewMode === "kanban" ? "default" : "ghost"}
                size="icon"
                className="h-9 w-9"
                onClick={() => onViewModeChange("kanban")}
                title="Kanban view"
              >
                <Columns className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="icon"
                className="h-9 w-9"
                onClick={() => onViewModeChange("list")}
                title="List view"
              >
                <List className="h-4 w-4" />
              </Button>

              <div className="w-px h-6 bg-border mx-1" />

              {/* Export/Import */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9" onClick={onExportJSON} title="Export JSON">
                    <Download className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Export JSON</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9" onClick={onImportJSON} title="Import JSON">
                    <Upload className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Import JSON</TooltipContent>
              </Tooltip>

              {/* Help */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9" onClick={onHelp} title="Help & tutorial">
                    <CircleHelp className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Help & tutorial</TooltipContent>
              </Tooltip>

              {/* Theme toggle */}
              <Button variant="ghost" size="icon" className="h-9 w-9" onClick={toggleTheme} title="Toggle theme">
                {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </Button>

              {/* Add task */}
              <Button size="sm" className="h-9 gap-1 ml-1" onClick={onAddTask}>
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add Task</span>
              </Button>
            </div>
          </div>
        </div>
      </header>
    </TooltipProvider>
  );
}
