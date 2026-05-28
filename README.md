# Next-Gen Learning Dashboard 🚀

A high-fidelity "Student Dashboard" prototype built for the Frontend Intern Challenge. It focuses on a modern "new edge" dark-mode aesthetic, zero layout shifts, and buttery-smooth interactions.

## 🛠 Tech Stack

- **Framework:** Next.js (App Router)
- **Database/BaaS:** Supabase
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React

## ✨ Features

- **Bento Grid Layout:** Fully responsive grid layout that adapts from desktop (4 columns with side nav) to tablet (2 columns), down to mobile (single column with a bottom navigation bar).
- **Smooth Animations:** Hardware-accelerated animations using Framer Motion spring physics. Cards elevate smoothly on hover, and the progress bars physically animate to their target widths on load.
- **Micro-interactions:** The sidebar features a snappy background highlight that follows the active navigation item using `layoutId`.
- **Server-Side Data:** Courses are fetched securely from a Supabase PostgreSQL database using React Server Components.
- **Robust Loading & Error Handling:** Includes custom `loading.tsx` skeleton screens (with pulsing effects) and a graceful `error.tsx` boundary fallback just in case the database connection fails.
- **Zero Layout Shifts:** Built using pure semantic HTML and strict CSS transforms for hover states so the browser never has to recalculate the layout on interaction.

## 🚀 Getting Started

### 1. Database Setup (Supabase)
Since the course cards are generated dynamically, you'll need to set up a quick Supabase database.
1. Create a new Supabase project.
2. Create a `courses` table with the following schema:
   - `id` (uuid, primary key)
   - `title` (text)
   - `progress` (integer)
   - `icon_name` (text) - e.g., "Code", "BookOpen", "Database"
   - `created_at` (timestamp)
3. Insert 3 or 4 mock rows so the dashboard has something to show. Make sure to turn off Row Level Security (RLS) for testing, or add a policy to allow public reads.

### 2. Environment Variables
Create a `.env.local` file in the root of the project and add your Supabase keys:
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 3. Run the App
Install dependencies and spin up the development server:
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see the dashboard.
