# defineUrStack 🚀

Welcome to **defineUrStack**—a premium, visual architecture builder and tech-stack generator designed to help developers and founders architect, estimate, and eventually generate their entire codebase with a single click.

## 🌟 What We Have Built

### 1. Premium YC-Inspired User Interface
We completely overhauled the aesthetics to match the highest standards of modern developer tools (like Vercel or Linear).
- **True Dark Mode & Mesh Gradients**: Built on a rich `#000000` true black background, featuring a subtle, fixed Y-Combinator orange radial mesh gradient (`.mesh-bg`).
- **Glassmorphism**: All tech-stack cards utilize frosted glass effects (`backdrop-blur-2xl`, `bg-white/60` or `bg-black/60`) with razor-thin translucent borders.
- **Micro-Animations**: Hovering over configuration cards triggers smooth lift animations (`-translate-y-1`) and casts a glowing orange drop-shadow.

### 2. The Web & Mobile App Builders
Two dedicated builder interfaces (`StackSelector.tsx` and `AppStackSelector.tsx`) that allow users to visually piece together their architecture:
- **Comprehensive Categories**: Options span across Frontend, Backend, Database, ORM, Authentication, Styling, State Management, Storage, Payments, Testing, CI/CD, and Analytics.
- **Required vs Optional**: Core architectural pillars are marked with a red asterisk (`*`). Optional integrations explicitly feature a "None / Skip" option.

### 3. Architecture Tier Engine
A global state-driven toggle ("Hobbyist" vs "Production") that intelligently manages the builder's behavior.
- **Hobbyist Mode**: Automatically locks the user into 100% free, open-source, or generous free-tier services. Paid/Enterprise options (like AWS RDS or Prisma Accelerate) are deeply faded out, grayed, and disabled to protect the user's budget.
- **Production Mode**: Unlocks the entire ecosystem, allowing custom mixing and matching of enterprise-grade solutions.

### 4. Dynamic Compatibility Engine (Python Microservice)
To prevent users from generating a stack that has known integration friction (e.g., trying to use a SQL ORM with MongoDB), we built a dedicated Python rules engine.
- **FastAPI + Pydantic (`/backend`)**: A standalone Python backend that receives the user's live configuration.
- **Real-time UI Filtering**: Every time a user changes a dropdown, the Next.js frontend (`store.ts`) pings the Python backend. The backend returns a strict compatibility matrix.
- **Visual Feedback**: Any incompatible technology is instantly grayed out and branded with an **(Incompatible)** badge in the dropdown menu.

### 5. Global State Management
Powered by **Zustand** (`src/modules/builder/store.ts`), the application state is strictly typed and universally available. It seamlessly handles the debounced API calls to the Python backend and manages the complex interactions between the Tier switch and the individual tech dropdowns.

---

## 🛠️ Tech Stack

**Frontend / Core Platform:**
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Shadcn UI
- Zustand (State Management)

**Compatibility Engine (Microservice):**
- Python
- FastAPI
- Pydantic
- Uvicorn

## 🚀 How to Run Locally

Because the application features a polyglot architecture, you must run both servers simultaneously.

**1. Start the Python Backend**
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

**2. Start the Next.js Frontend**
Open a new terminal at the project root:
```bash
npm run dev
```
Navigate to `http://localhost:3000` to interact with the builder!
