# ProjectFlow AI - Smart Project Tracking

A full-stack, AI-augmented project tracking application built to manage workflows efficiently. It features a modern React frontend, a Python FastAPI backend, secure Supabase authentication, and an intelligent AI task-generation engine.

## 🚀 Features

- **Secure Authentication**: Full login and registration system utilizing Supabase Auth to securely sandbox customized user data.
- **Project & Task Management**: Create custom projects, add actionable tasks, instantly update task statuses (Todo, In Progress, Done) via a clean Kanban-style interface, and permanently delete items.
- **AI Auto-Tasks (Bonus)**: Leveraging the Google Gemini AI REST API, the application can instantly analyze a project's description and automatically generate a logical sequence of actionable tasks directly onto your project board.
- **Premium Vanity UI**: Built without styling frameworks—utilizing pure Vanilla CSS to create responsive glassmorphism, fluid micro-animations, modern typography (`Inter`), and clean `lucide-react` iconography.

## 💻 Tech Stack

- **Frontend**: React.js (Vite)
- **Backend / API**: Python (FastAPI, Uvicorn, Pydantic)
- **Database & Auth**: Supabase (PostgreSQL)
- **AI Integration**: Google Gemini API (RESTful integration)

## 🛠️ Setup & Installation

### 1. Database Setup
1. Create a [Supabase](https://supabase.com/) project.
2. Open the Supabase SQL editor and run the `supabase_schema.sql` file found in this repository. This will instantly generate the `projects` and `tasks` tables with proper foreign key relations and `user_id` bindings.

### 2. Backend Setup
Navigate into the `backend` directory and install the Python dependencies:
```bash
cd backend
python -m pip install -r requirements.txt
```
Create a `.env` file in the `backend` folder containing your API keys:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-api-key
GEMINI_API_KEY=your-gemini-api-key
```
Start the FastAPI server:
```bash
python -m uvicorn main:app --reload
```

### 3. Frontend Setup
In a new terminal window, navigate to the `frontend` directory:
```bash
cd frontend
npm install
```
Start the React development server:
```bash
npm run dev
```

The application will now be running locally at `http://localhost:5173/`!
