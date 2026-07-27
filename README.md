
<div align="center">
  <br/>
  <div style="display: flex; align-items: center; justify-content: center; gap: 12px;">
    <div style="display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 12px; background: #4F46E5;">
      <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" width="28" height="28">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 14l2 2 4-4" />
      </svg>
    </div>
    <h1 style="font-size: 2.5rem; font-weight: 800; margin: 0;">TaskFlow</h1>
  </div>
  <p style="font-size: 1.1rem; color: #6B7280; margin-top: 8px;">
    A beautiful Kanban-style task management app built with React + TypeScript + Tailwind CSS
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React"/>
    <img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white" alt="TypeScript"/>
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
    <img src="https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white" alt="Vite"/>
    <img src="https://img.shields.io/badge/dnd--kit-^6-FF6B6B?logoColor=white" alt="dnd-kit"/>
  </p>

  <br/>
  <img src="public/taskflow-banner.svg" alt="TaskFlow Kanban Board" width="800" style="border-radius: 12px; border: 1px solid #e5e7eb;"/>
  <br/>
  <br/>
</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📝 **Kanban Board** | Three-column view — **To Do → In Progress → Done** |
| 🎯 **Priority System** | Color-coded: 🟢 Low, 🟡 Medium, 🟠 High, 🔴 Urgent |
| 🔍 **Search & Filter** | Real-time search + filter by status, priority, category |
| 📊 **List View** | Sortable table view with column headers |
| 🌙 **Dark Mode** | Toggle with localStorage preference |
| 💾 **Local Storage** | All data persists across page refreshes |
| 📱 **Responsive** | Mobile (1 col), Tablet (2 col), Desktop (3 col) |
| 🔄 **Drag & Drop** | Smooth drag-and-drop via @dnd-kit |
| 📤 **Export/Import** | JSON backup & restore |
| 🏷️ **Custom Categories** | Create your own task categories |
| ⏰ **Due Reminders** | Overdue & due-today notifications |
| 🎬 **Animations** | Smooth Framer Motion transitions |

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/KeshabStudios/task-manager.git

# Navigate to the project
cd task-manager

# Install dependencies
npm install

# Start the development server
npm run dev
```

---

## 🧰 Tech Stack

| Technology | Purpose |
|-----------|---------|
| [React 19](https://react.dev) | UI Framework |
| [TypeScript](https://www.typescriptlang.org) | Type Safety |
| [Vite 8](https://vitejs.dev) | Build Tool |
| [Tailwind CSS 3](https://tailwindcss.com) | Styling |
| [shadcn/ui](https://ui.shadcn.com) | UI Components |
| [@dnd-kit](https://dndkit.com) | Drag & Drop |
| [Framer Motion](https://framer.com/motion) | Animations |
| [Lucide React](https://lucide.dev) | Icons |
| [date-fns](https://date-fns.org) | Date Formatting |
| [React Router v6](https://reactrouter.com) | Routing |

---

## 📁 Project Structure

```
src/
├── types/
│   └── index.ts                    # TypeScript types & helpers
├── hooks/
│   ├── useLocalStorage.ts          # Persistent state
│   └── useFilterTasks.ts           # Search & filter logic
├── data/
│   └── sampleTasks.ts              # Pre-loaded sample data
├── components/
│   ├── ThemeProvider.tsx            # Dark/light mode
│   ├── TaskApp.tsx                  # Main container
│   ├── OnboardingTutorial.tsx       # First-time user guide
│   ├── Header/
│   │   └── Header.tsx              # Search, filters, actions
│   ├── Board/
│   │   ├── KanbanView.tsx          # DnD context
│   │   ├── Column.tsx              # Droppable column
│   │   └── TaskCard.tsx            # Sortable card
│   ├── ListView/
│   │   ├── ListView.tsx            # Table view
│   │   └── TableRow.tsx            # Table row
│   └── Modals/
│       ├── TaskFormModal.tsx        # Add/Edit form
│       ├── ConfirmModal.tsx         # Delete dialog
│       └── TaskDetailModal.tsx      # Task details
├── pages/
│   ├── Index.tsx                    # Home page
│   └── NotFound.tsx                 # 404 page
└── App.tsx                          # Root with providers
```

---

## 🎯 How It Works

### Kanban Board
Three columns — drag tasks between them to update status. Each column shows a live task count.

### Quick Complete
Check the ☑️ box on any task card to instantly mark it Done. Uncheck to move it back.

### Add / Edit / Delete
- Click **"+ Add Task"** button or column **"+"** icon
- Click **✏️** on any card to edit
- Click **🗑️** with confirmation to delete
- Click a card to view full details

### Filtering
Search by title/description, filter by Status, Priority, or Category. Click ✕ to reset all.

---

## 🎨 Color System

| Intent | Badge |
|--------|-------|
| **Low** Priority | 🟢 `bg-emerald-100 text-emerald-800` |
| **Medium** Priority | 🟡 `bg-amber-100 text-amber-800` |
| **High** Priority | 🟠 `bg-orange-100 text-orange-800` |
| **Urgent** Priority | 🔴 `bg-rose-100 text-rose-800` |
| **Primary** UI | 🔵 `bg-indigo-600` |

---

## 🗺️ Roadmap

- ✅ Kanban Board with Drag & Drop
- ✅ Task CRUD (Create, Read, Update, Delete)
- ✅ Priority Indicators & Color System
- ✅ Search & Filter
- ✅ List View with Sorting
- ✅ Export / Import JSON Backup
- ✅ Custom Categories
- ✅ Due Date Reminders
- ✅ Dark Mode
- ✅ Animations (Framer Motion)
- ✅ Onboarding Tutorial
- ✅ Responsive Design
- ⬜ Due Date Push Notifications
- ⬜ Recurring Tasks
- ⬜ Tags & Labels

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

<div align="center">
  <sub>Built with ❤️ using React + TypeScript + Tailwind CSS</sub>
  <br/>
  <sub>© 2024 TaskFlow. All rights reserved.</sub>
</div>
