<p align="center">

![React](https://img.shields.io/badge/Framework-React%2019-blue?logo=react)
![Vite](https://img.shields.io/badge/Build-Vite-purple?logo=vite)
![CSS](https://img.shields.io/badge/Styling-Vanilla%20CSS-blue?logo=css3)
![Recharts](https://img.shields.io/badge/Charts-Recharts-orange)
![Lucide](https://img.shields.io/badge/Icons-Lucide-lightgrey)

</p>

# Finance Dashboard UI
 
> Built by **Devesh Sharma** · [devesh200300@gmail.com](mailto:devesh200300@gmail.com)

---

## 📸 Screenshots

### Dashboard — Dark Mode
![Dashboard Dark](./screenshots/dashboard-dark.png)
> Deep charcoal UI with teal accent, "Good morning" greeting, total balance hero, summary cards, balance trend chart, spending donut, recent transactions, and statistics panel.

### Dashboard — Light Mode
![Dashboard Light](./screenshots/dashboard-light.png)
> Soft gray background with white cards and mint-teal accent — clean and readable in daylight.

### Transactions Page
![Transactions](./screenshots/transactions.png)
> Full transaction table with search, multi-filter, column sorting, pagination, and CSV/JSON export.

### Insights Page
![Insights](./screenshots/insights.png)
> KPI cards, monthly comparison bar chart, top 5 expenses list, and category spending breakdown.

---

## 🚀 Quick Start

### Prerequisites

| Tool    | Version |
|---------|---------|
| Node.js | ≥ 18.x  |
| npm     | ≥ 9.x   |

### Install & Run

```bash
# 1. Clone the repository
git clone https://github.com/USER_NAME/finance-dashboard.git
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
# → http://localhost:5173
```

### Production Build

```bash
npm run build      # Compiles to /dist
npm run preview    # Locally preview the production build
```

---

## 🗂️ Project Structure

```
finance-dashboard/
├── public/
│   └── screenshots/           ← App screenshots for this README
│
├── src/
│   ├── main.jsx               ← React entry point
│   ├── App.jsx                ← Root layout + tab routing
│   ├── App.css                ← Entire design system (tokens, components, responsive)
│   ├── index.css              ← Minimal body reset
│   │
│   ├── assets/
│   │   └── zorvynfulllogolight.png
│   │
│   ├── context/
│   │   └── AppContext.jsx     ← Global state: useReducer + localStorage sync
│   │
│   ├── data/
│   │   └── mockData.js        ← 53 transactions (Nov 2025–Apr 2026) + categories
│   │
│   ├── utils/
│   │   └── helpers.js         ← formatCurrency, calculateTotals, getInsights, exportToCSV/JSON
│   │
│   └── components/
│       ├── Sidebar.jsx           ← Logo, nav, "Upgrade to Pro" promo card
│       ├── Header.jsx            ← Sticky bar: page title, role switcher, theme toggle
│       ├── DashboardPage.jsx     ← Greeting, balance hero, stats panel, recent transactions
│       ├── SummaryCards.jsx      ← 3 KPI cards: Income · Expenses · Savings Rate
│       ├── BalanceTrend.jsx      ← Area chart: monthly income vs expenses
│       ├── SpendingBreakdown.jsx ← Donut chart: spending by category
│       ├── TransactionList.jsx   ← Full table with filters, sort, pagination, export
│       ├── TransactionForm.jsx   ← Add / Edit modal with validation
│       └── InsightsPanel.jsx     ← KPI cards, bar chart, top 5, category bars
│
├── package.json
├── vite.config.js
└── README.md
```

---

## 🛠️ Tech Stack

| Layer         | Choice                          | Rationale                                                        |
|---------------|---------------------------------|------------------------------------------------------------------|
| **Framework** | React 19 + Vite                 | Fast HMR, modern React features, lean production bundle          |
| **Styling**   | Vanilla CSS + Custom Properties | Full design-token control, zero runtime cost, seamless dark mode |
| **Charts**    | Recharts                        | React-native, declarative, responsive containers out of the box  |
| **Icons**     | Lucide React                    | Consistent stroke icons, fully tree-shakeable                    |
| **State**     | React Context + `useReducer`    | Predictable, action-based — no external dependencies needed      |
| **Font**      | Inter (Google Fonts)            | Industry standard for fintech UIs, optimised variable font       |
| **Storage**   | localStorage                    | Transactions, theme, and role survive page refresh               |

---

## ✨ Features

### 1 · Dashboard Overview

The dashboard (`DashboardPage.jsx`) opens with a time-aware greeting ("Good morning / afternoon / evening, Devesh!") and is arranged in a **two-column grid**:

**Left column**
- **Balance hero** — Total balance in large bold numerals with a teal "Withdraw" button and savings-rate badge
- **3 Summary KPI Cards** — Income, Expenses, Savings Rate; each with a coloured accent border, icon, and month-over-month trend pill
- **Balance Trend Chart** — Area chart of monthly income vs expenses across all 6 months of data
- **Spending Donut** — Category breakdown with a percentage legend
- **Recent Transactions** — Last 5 entries with amount, description, date, and status

**Right column**
- **Statistics Panel** — All-time income total, savings growth badge, monthly breakdown for last 3 months, decorative sparkline bars

---

### 2 · Transactions Page

| Feature           | Detail                                                    |
|-------------------|-----------------------------------------------------------|
| Real-time search  | Filters by description and category as you type           |
| Type filter       | All · Income · Expense                                    |
| Category filter   | Any of the 10 defined categories                          |
| Date range        | From / To date picker pair                                |
| Column sorting    | Click any header; second click reverses direction          |
| Pagination        | 10 rows per page with numbered controls                   |
| CSV export        | Downloads all currently-filtered transactions as `.csv`   |
| JSON export       | Downloads all currently-filtered transactions as `.json`  |
| Add transaction   | Modal form — **Admin role only**                          |
| Edit transaction  | Pre-filled modal — **Admin role only**                    |
| Delete transaction| Confirmation dialog — **Admin role only**                 |

---

### 3 · Role-Based UI (RBAC)

A sliding pill toggle in the header switches between two roles:

| Role       | Capabilities                                                |
|------------|-------------------------------------------------------------|
| **Viewer** | Read-only — all mutation controls (Add, Edit, Delete) hidden |
| **Admin**  | Full CRUD — Add button visible, Edit & Delete icons per row  |

The active role persists to `localStorage`. Switching to Viewer also closes any open form modal.

---

### 4 · Insights Page

**Four KPI cards**

| Card                     | What it shows                                              |
|--------------------------|------------------------------------------------------------|
| Highest Spending         | Category name, total spend, % of all expenses              |
| Monthly Expense Change   | % delta between the two most recent months with direction  |
| Average Expense          | Mean value across all expense transactions                 |
| Savings Rate             | (Income − Expenses) / Income as a percentage               |

**Two charts**
- Monthly Comparison — Side-by-side income vs expenses bars for every month
- Top 5 Expenses — Ranked list with category colour, description, and amount

**Category breakdown**
- Horizontal relative progress bars for every expense category, sorted by total spend

---

### 5 · Dark / Light Mode

Toggled by the sun/moon button in the header. The theme is stored as `data-theme="dark|light"` on `<html>` — all colour values are CSS custom properties so the entire UI switches instantly with zero JavaScript style mutations.

| Token            | Dark                | Light               |
|------------------|---------------------|---------------------|
| `--bg`           | `#161616`           | `#f0f0f0`           |
| `--surface`      | `#1e1e1e`           | `#ffffff`           |
| `--accent`       | `#38d9d9`           | `#2bbfbf`           |
| `--text`         | `#ffffff`           | `#111111`           |
| `--text-2`       | `#888888`           | `#666666`           |

---

### 6 · State Management

All state lives in a single `AppContext` powered by `useReducer`:

```js
{
  transactions:        Transaction[],       // ADD / UPDATE / DELETE
  filters: {
    type, category, search,
    dateFrom, dateTo,
    sortBy, sortOrder
  },
  role:                'viewer' | 'admin',
  theme:               'dark'   | 'light',
  activeTab:           'dashboard' | 'transactions' | 'insights',
  showTransactionForm: boolean,
  editingTransaction:  null | Transaction,
  currentPage:         number,
  itemsPerPage:        10,
}
```

**Persistence** — `useEffect` serialises `transactions`, `theme`, and `role` to `localStorage` on every change. On boot, saved state is merged with defaults so future new fields never break existing data.

**Theme sync** — A separate `useEffect` calls `document.documentElement.setAttribute('data-theme', state.theme)`, keeping the CSS variable layer in sync with no inline styles.

---


## 🎨 Design Approach

### Why vanilla CSS over Tailwind or MUI?

The assignment tests UI design ability. Writing the full design system from scratch in CSS custom properties shows ownership of every visual decision — colour palette, spacing scale, animation timing, responsive breakpoints, and dark/light tokens — in a way that utility-class frameworks or component libraries abstract away.

### Why no React Router?

The app has three views. A single `activeTab` string in context keeps the bundle lean, avoids a routing dependency, and keeps navigation logic colocated with the state that drives it.

### Why Recharts?

It renders as standard SVG inside React's tree so CSS custom properties work natively for tooltip backgrounds and axis text. Responsive container primitives are built-in, avoiding manual resize observer wiring.

### Visual language

The UI was designed to resemble professional fintech dashboards:

- **Dark mode** — Pure charcoal `#161616` background, no gradients or texture, glassmorphism-free solid surfaces with subtle `rgba` borders. Teal `#38d9d9` used exclusively for CTAs and active states.
- **Light mode** — Soft gray `#f0f0f0` base, white card surfaces with feathered drop shadows, slightly muted teal `#2bbfbf` accent. Clean and professional without being clinical.

Both modes share the same component tree and CSS class names. Only custom property values differ — making the toggle near-zero cost.

---

## 📊 Mock Data

**53 transactions** across 6 months (November 2025 – April 2026) covering 10 categories:

| Category          | Type    | Example entries                         |
|-------------------|---------|-----------------------------------------|
| Food & Dining     | Expense | Grocery Store, Valentine Dinner         |
| Transport         | Expense | Uber Rides, Train Tickets, Gas Station  |
| Shopping          | Expense | Holiday Shopping, New Shoes, New Jacket |
| Bills & Utilities | Expense | Electric Bill, Internet Bill, Phone Bill|
| Entertainment     | Expense | Netflix, Spotify, Concert Tickets       |
| Health            | Expense | Doctor Visit, Pharmacy, Gym Membership  |
| Salary            | Income  | Monthly Salary, Christmas Bonus         |
| Freelance         | Income  | Web Project, App Development, Logo Design|
| Investment        | Income  | Investment Dividend, Investment Return  |
| Other             | Expense | Miscellaneous                           |

This range ensures all charts have meaningful data: trend lines span 6 months, the donut shows 8+ categories, and the top-5 list always has distinct entries.

---

## 📱 Responsive Breakpoints

| Breakpoint   | Layout behaviour                                               |
|--------------|----------------------------------------------------------------|
| **> 1200px** | Full desktop: sidebar + 2-col dashboard + 4-col insight grid  |
| **768–1200px**| Sidebar visible, dashboard collapses to single column         |
| **< 768px**  | Sidebar hidden behind hamburger overlay, full single-column   |

---

## 🔧 Swap the Logo

1. Drop your file into `src/assets/` (PNG or SVG)
2. In `Sidebar.jsx` update the import:

```jsx
import MyLogo from '../assets/your-logo.png';
// <img src={MyLogo} alt="My Brand" className="zorvyn-logo-img" />
```

3. For a favicon, place `favicon.ico` in `/public/` — Vite serves it automatically.

---

## 👤 Author

**Devesh Sharma**   
📧 [devesh200300@gmail.com](mailto:devesh200300@gmail.com)

---

*Submission deadline: **Mon, 06 Apr 2026 · 10:00 PM**