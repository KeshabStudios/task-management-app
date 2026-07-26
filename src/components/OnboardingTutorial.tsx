import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, ChevronLeft, CheckCircle2, Columns, Plus, Search, ArrowRightToLine, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface OnboardingTutorialProps {
  open: boolean;
  onClose: () => void;
}

const steps = [
  {
    icon: <CheckCircle2 className="h-8 w-8 text-indigo-600" />,
    title: "👋 Welcome to TaskFlow!",
    description: "Your personal task management app. Organize work, track progress, and get things done — all in one place.",
    color: "bg-indigo-50 dark:bg-indigo-950/30",
    border: "border-indigo-200 dark:border-indigo-800",
  },
  {
    icon: <Columns className="h-8 w-8 text-sky-600" />,
    title: "📋 Kanban Board",
    description: "Three columns — To Do, In Progress, Done. Drag tasks between columns to update their status. Each column shows how many tasks are inside.",
    color: "bg-sky-50 dark:bg-sky-950/30",
    border: "border-sky-200 dark:border-sky-800",
  },
  {
    icon: <Plus className="h-8 w-8 text-emerald-600" />,
    title: "➕ Add New Task",
    description: 'Click the "Add Task" button or the "+" icon on any column. Fill in title, description, priority, category, and due date.',
    color: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800",
  },
  {
    icon: <ArrowRightToLine className="h-8 w-8 text-amber-600" />,
    title: "🔄 Drag & Drop",
    description: "Grab a task card by the dotted grip icon (⋮≡) and drag it to another column. It's the fastest way to move tasks between stages.",
    color: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200 dark:border-amber-800",
  },
  {
    icon: <CheckCircle2 className="h-8 w-8 text-emerald-600" />,
    title: "✅ Mark Complete",
    description: "Check the ☑️ box on any task card to instantly mark it as Done. Uncheck to move it back to To Do — no dragging needed!",
    color: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800",
  },
  {
    icon: <Search className="h-8 w-8 text-purple-600" />,
    title: "🔍 Search & Filter",
    description: "Use the search bar to find tasks by title or description. Filter by Status, Priority, or Category. Click ✕ to clear all filters.",
    color: "bg-purple-50 dark:bg-purple-950/30",
    border: "border-purple-200 dark:border-purple-800",
  },
  {
    icon: <Moon className="h-8 w-8 text-indigo-600" />,
    title: "⚙️ More Features",
    description: "📊 List View — switch between Kanban & table · 🌙 Dark Mode toggle · 📤 Export/Import JSON backup · 🏷️ Custom Categories · ⏰ Due Date Reminders",
    color: "bg-indigo-50 dark:bg-indigo-950/30",
    border: "border-indigo-200 dark:border-indigo-800",
  },
  {
    icon: <CheckCircle2 className="h-8 w-8 text-emerald-600" />,
    title: "🚀 You're All Set!",
    description: "Start by adding your first task or exploring the sample tasks. Everything you do is saved automatically in your browser.",
    color: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800",
    isLast: true,
  },
];

export function OnboardingTutorial({ open, onClose }: OnboardingTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleClose = () => {
    setCurrentStep(0);
    onClose();
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      handleClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
    }
  };

  const step = steps[currentStep];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        >
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: "spring", duration: 0.5 }}
            className={`relative w-full max-w-lg rounded-2xl border-2 ${step.border} ${step.color} shadow-2xl overflow-hidden`}
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 p-1.5 rounded-full bg-background/80 hover:bg-background transition-colors z-10"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Step indicator dots */}
            <div className="flex justify-center gap-1.5 pt-5">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === currentStep
                      ? "w-8 bg-indigo-600"
                      : i < currentStep
                        ? "w-1.5 bg-indigo-300"
                        : "w-1.5 bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>

            {/* Content */}
            <div className="p-6 pt-4 text-center">
              <div className="flex justify-center mb-4">{step.icon}</div>
              <h2 className="text-xl font-bold mb-2">{step.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 pb-5 pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePrev}
                disabled={currentStep === 0}
                className="gap-1"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>

              <span className="text-xs text-muted-foreground">
                {currentStep + 1} / {steps.length}
              </span>

              <Button size="sm" onClick={handleNext} className="gap-1">
                {currentStep === steps.length - 1 ? (
                  <>
                    Get Started
                    <CheckCircle2 className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>

            {/* Skip link */}
            {currentStep < steps.length - 1 && (
              <div className="text-center pb-4">
                <button
                  onClick={handleClose}
                  className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
                >
                  Skip tutorial
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
