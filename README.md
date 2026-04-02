# FinDash — Finance Dashboard

A modern, interactive finance dashboard built with **React 19 + Vite**.  
Track income, expenses, and spending patterns with beautiful charts, role-based UI, and a polished dark/light theme.

---

## ✨ Features

### Dashboard Overview
- **Summary Cards** — Total Balance, Income, Expenses, and Savings Rate with trend indicators
- **Balance Trend** — Area chart showing monthly income vs expenses over time
- **Spending Breakdown** — Donut chart with category-wise spending distribution

### Transactions
- Full transaction table with **50+ mock entries** across 6 months
- **Search** — Real-time text search across descriptions and categories
- **Multi-filter** — Filter by type (income/expense), category, and date range
- **Column sorting** — Click any column header to sort ascending/descending
- **Pagination** — 10 items per page with navigation controls
- **CRUD** — Add, edit, and delete transactions (Admin role only)
- **Export** — Download filtered transactions as CSV or JSON

### Role-Based UI (RBAC)
- Toggle between **Viewer** and **Admin** roles via header switch
- **Viewer**: Read-only access — no add/edit/delete buttons visible
- **Admin**: Full CRUD controls with add button and row-level edit/delete

### Insights
- **Highest Spending Category** — With amount and percentage of total
- **Monthly Expense Change** — Percentage change vs previous month
- **Average Expense** — Mean transaction size across all expenses
- **Savings Rate** — Overall income-to-savings ratio
- **Monthly Comparison** — Bar chart comparing income/expenses by month
- **Top 5 Expenses** — Largest single transactions ranked
- **Category Spending Bars** — Horizontal bar visualization for all categories

### Design & UX
- 🌙 **Dark/Light Mode** — Toggle with smooth CSS variable transitions
- 📱 **Fully Responsive** — Sidebar collapses on mobile, cards reflow
- 🎨 **Glassmorphism** — Semi-transparent surfaces with backdrop blur
- ✨ **Micro-animations** — Card hover lifts, chart entry animations, floating empty states
- 💾 **localStorage Persistence** — Transactions, theme, and role saved across sessions
- 🚫 **Empty States** — Friendly UI when no data matches filters

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build Tool | Vite |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | Vanilla CSS + CSS Custom Properties |
| State | React Context + useReducer |
| Persistence | localStorage |
| Font | Inter + Syne (Google Fonts) |

---

## 📁 Project Structure

```
src/
├── main.jsx                    # Entry point
├── App.jsx                     # Root component with tab routing
├── App.css                     # Complete design system + all styles
├── index.css                   # Minimal global reset
├── context/
│   └── AppContext.jsx          # State management (Context + useReducer)
├── data/
│   └── mockData.js             # 50+ transactions, categories, helpers
├── components/
│   ├── Sidebar.jsx             # Navigation sidebar (responsive)
│   ├── Header.jsx              # Role switcher + theme toggle
│   ├── SummaryCards.jsx        # Balance, Income, Expenses, Savings cards
│   ├── BalanceTrend.jsx        # Area chart (income vs expenses)
│   ├── SpendingBreakdown.jsx   # Donut chart (spending by category)
│   ├── TransactionList.jsx     # Full table with filters/sort/search
│   ├── TransactionForm.jsx     # Add/Edit modal (admin only)
│   └── InsightsPanel.jsx       # Insights cards + charts + rankings
└── utils/
    └── helpers.js              # Formatters, calculations, CSV/JSON export
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Zoryan

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at [http://localhost:5173](http://localhost:5173).

### Production Build

```bash
npm run build
npm run preview
```

---

## 🎨 Design Approach

### Color System
- **Dark theme** (default): Deep navy backgrounds (`#070c18`) with vivid cyan accent and glow effects
- **Light theme**: Clean white surfaces with matching accents
- Semantic colors: Green for income, Red for expenses, Cyan accent, Purple for savings
- Dot-grid texture and ambient glow blobs for depth

### Typography
- **Inter** — body text with fluid weight hierarchy (300–800)
- **Syne** — display/logo font for premium branding feel

### Layout Strategy
- CSS Grid for card layouts with responsive breakpoints at 768px and 1200px
- Flexbox for flex components and toolbar alignment
- Sidebar fixed positioning with gradient background and glow accents

### Accessibility
- Proper ARIA labels on interactive elements
- Keyboard-navigable (Escape to close modals)
- Semantic HTML5 elements
- Unique IDs on all interactive components

---

## 📊 State Management

The app uses a single `AppContext` with `useReducer` for centralized state:

| Slice | Description |
|---|---|
| `transactions[]` | Full CRUD transaction list |
| `filters` | Active type, category, search, date range, sort config |
| `role` | `'viewer'` or `'admin'` |
| `theme` | `'dark'` or `'light'` |
| `activeTab` | Current navigation tab |
| `currentPage` | Pagination state |
| `showTransactionForm` | Modal visibility |
| `editingTransaction` | Transaction being edited (or null) |

State persists to `localStorage` (transactions, theme, role) and restores on page load.

---

## 🔀 Role-Based Behavior

| Feature | Viewer | Admin |
|---|---|---|
| View dashboard | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| View insights | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |
| Export data | ✅ | ✅ |

---

## 📱 Responsive Design

| Breakpoint | Behavior |
|---|---|
| > 1200px | Full layout: sidebar + 4-column cards + 2-col charts |
| 768px – 1200px | 2-column cards, single-column charts |
| < 768px | Sidebar collapses to hamburger, single-column everything, simplified table |

---

## 🧪 Assumptions & Design Decisions

1. **Mock data** — 53 transactions across Nov 2025 – Apr 2026, covering 10 categories
2. **No backend** — All data is client-side; localStorage for persistence
3. **RBAC is UI-only** — Role switching is for demonstration; no auth layer
4. **Single-page tabbed navigation** — No router needed for this scope
5. **All styles in one CSS file** — Keeps the design system unified and easy to maintain

---

## 📄 License

This project was built as a frontend evaluation assignment.
