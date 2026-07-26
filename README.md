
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
    <img src="https://img.shields.io/badge/dnd--kit-^6-FF6B6B?logo=dnd&logoColor=white" alt="dnd-kit"/>
  </p>

  <p>
    <img src="https://img.shields.io/badge/license-MIT-blue" alt="License"/>
    <img src="https://img.shields.io/badge/PRs-welcome-brightgreen" alt="PRs Welcome"/>
  </p>

  <br/>

  <img src="public/placeholder.svg" alt="TaskFlow Screenshot" width="800" style="border-radius: 12px; border: 1px solid #e5e7eb;"/>

  <br/>
  <br/>
</div>

---

## ✨ Features

<table>
  <tr>
    <td width="50%">
      <h3>📝 Kanban Board</h3>
      <p>Three-column view — <strong>To Do → In Progress → Done</strong> — with drag-and-drop support via <code>@dnd-kit</code>.</p>
    </td>
    <td width="50%">
      <h3>🎯 Priority System</h3>
      <p>Color-coded priority badges: 🟢 Low, 🟡 Medium, 🟠 High, 🔴 Urgent — with matching card borders.</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>🔍 Search & Filter</h3>
      <p>Real-time search by title/description, plus filters for status, priority, and category.</p>
    </td>
    <td width="50%">
      <h3>📊 List View</h3>
      <p>Alternative table view with sortable columns — click headers to sort by title, priority, status, or due date.</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>🌙 Dark Mode</h3>
      <p>Toggle between light and dark themes. Your preference is saved in localStorage.</p>
    </td>
    <td width="50%">
      <h3>💾 Local Storage</h3>
      <p>All tasks persist automatically in the browser's localStorage — no backend required. Data survives page refreshes.</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>📱 Fully Responsive</h3>
      <p>Optimized for mobile (single column), tablet (2 columns), and desktop (3 columns Kanban).</p>
    </td>
    <td width="50%">
      <h3>📋 CRUD Operations</h3>
      <p>Create, Read, Update, and Delete tasks with elegant modal forms and confirmation dialogs.</p>
    </td>
  </tr>
</table>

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

The app will be available at **`http://localhost:5173`** (or the port shown in your terminal).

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
| [Lucide React](https://lucide.dev) | Icons |
| [date-fns](https://date-fns.org) | Date Formatting |
| [React Router v6](https://reactrouter.com) | Routing |

---

## 📁 Project Structure

```
src/
├── types/
│   └── index.ts                    # TypeScript types, labels & color maps
├── hooks/
│   ├── useLocalStorage.ts          # Persistent state via localStorage
│   └── useFilterTasks.ts           # Search & filter logic
├── data/
│   └── sampleTasks.ts              # Pre-loaded sample data
├── components/
│   ├── ThemeProvider.tsx            # Dark/light mode context
│   ├── TaskApp.tsx                  # Main app container & state management
│   ├── Header/
│   │   └── Header.tsx              # Search bar, filters, view/theme toggles
│   ├── Board/
│   │   ├── KanbanView.tsx          # DnD context & 3-column grid
│   │   ├── Column.tsx              # Droppable column with task count
│   │   └── TaskCard.tsx            # Sortable card with priority colors
│   ├── ListView/
│   │   ├── ListView.tsx            # Sortable table with column headers
│   │   └── TableRow.tsx            # Table row with inline actions
│   └── Modals/
│       ├── TaskFormModal.tsx        # Add/Edit form with date picker
│       ├── ConfirmModal.tsx         # Delete confirmation dialog
│       └── TaskDetailModal.tsx      # Task details preview
├── pages/
│   ├── Index.tsx                    # Home page
│   └── NotFound.tsx                 # 404 page
├── lib/
│   └── utils.ts                     # Utility functions (cn)
├── components/ui/                   # shadcn/ui components
├── App.tsx                          # Root component with providers
├── globals.css                      # Global styles & CSS variables
└── main.tsx                         # Entry point
```

---

## 🎯 How It Works

### Kanban Board
The default view displays three columns. Drag any task card to move it between columns. The drag-and-drop uses `@dnd-kit` with collision detection for a smooth, intuitive experience.

### Task Management
- **Add Task**: Click the **"+ Add Task"** button or the **"+"** icon on any column
- **Edit Task**: Click the pencil icon on a card, or open the detail modal and click **Edit**
- **Delete Task**: Click the trash icon — a confirmation dialog prevents accidental deletions
- **View Details**: Click any task card to see its full details

### Filtering & Searching
Use the search bar to find tasks by title or description. Combine with dropdown filters for status, priority, and category. Click the **clear filters** button (X) to reset all filters at once.

---

## 🎨 Color System

| Intent | Color | Badge Style |
|--------|-------|-------------|
| **Low** Priority | 🟢 Emerald | `bg-emerald-100 text-emerald-800` |
| **Medium** Priority | 🟡 Amber | `bg-amber-100 text-amber-800` |
| **High** Priority | 🟠 Orange | `bg-orange-100 text-orange-800` |
| **Urgent** Priority | 🔴 Rose | `bg-rose-100 text-rose-800` |
| **Primary** (UI) | 🔵 Indigo | `bg-indigo-600` |

---

## 🧪 Sample Tasks

The app comes pre-loaded with 7 sample tasks across different statuses, priorities, and categories (Work, Personal, Study, Health). You can delete them or add your own — changes are saved to localStorage immediately.

---

## 🗺️ Roadmap

- [x] Kanban Board with Drag & Drop
- [x] Task CRUD (Create, Read, Update, Delete)
- [x] Priority Indicators & Color System
- [x] Search & Filter
- [x] List View with Sorting
- [x] Local Storage Persistence
- [x] Dark Mode
- [x] Responsive Design
- [ ] Export / Import JSON Backup
- [ ] Custom Categories
- [ ] Due Date Reminders
- [ ] Animations (framer-motion)

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <sub>Built with ❤️ using React + TypeScript + Tailwind CSS</sub>
  <br/>
  <sub>© 2024 TaskFlow. All rights reserved.</sub>
</div>
