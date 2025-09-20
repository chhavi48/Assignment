# 📊 Pixel-Perfect Dashboard + Orders (Light/Dark, Responsive)

This project is a **React + TypeScript** application implementing a **pixel-perfect Dashboard and Orders page** based on the provided design references (`ss1.png`, `ss2.png`).  
It demonstrates **UI precision, dark/light themes, responsiveness, routing, mock APIs, animations, accessibility, and testing** as outlined in the assignment requirements.

---

## 🚀 Features

### 🎨 Pixel-Perfect UI
- Exact match to design (layout, spacing, typography, colors).
- UI components for buttons, inputs, cards, tables, modals, charts, badges, tooltips.
- Hover, focus, and active states.
- Fully responsive (desktop → tablet → mobile).

### 🌗 Dark & Light Mode
- CSS variables (Tailwind tokens).
- Manual theme toggle + system `prefers-color-scheme`.
- Theme persisted in `localStorage`.

### 🛠️ Routing & Navigation
- `/dashboard` (default route).
- `/orders` page.
- Sidebar navigation + row click → `/orders/:id`.

### 📊 Dashboard Page
- KPI Cards: Customers, Orders, Revenue, Growth (animated counters).
- Charts:
  - Revenue line chart (Current Week vs Previous Week).
  - Projections vs Actuals bar chart.
  - Revenue by Location (map + numbers).
  - Total Sales donut chart.
- Top Selling Products table.
- Notifications & Activities panel.

### 📋 Orders Page
- Data Table: Order ID, User, Project, Address, Date, Status.
- Features:
  - 🔍 Search (debounced 300ms).
  - 🎯 Filters (by status).
  - ↕️ Sorting (ID, User, Project, Date, Status).
  - 📄 Pagination.
  - Row click → details page (`/orders/:id`).
- Mobile view → stacked card layout.
