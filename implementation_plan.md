# Goal Description
Build a Project Tracking Application with a React frontend, Python FastAPI backend, and Supabase PostgreSQL database. The application will track Projects and Tasks, and utilize AI to enhance productivity (e.g., breaking projects down into tasks automatically).

## User Review Required

> [!IMPORTANT]
> To proceed with this plan, please clarify the following:
> 1. **AI Provider**: Which AI service would you like to use for the Python backend? (e.g., OpenAI API, Gemini API, Anthropic, or a local model?)
> 2. **Supabase Setup**: Do you already have a Supabase project created?
>    - If YES: Please provide the `SUPABASE_URL` and `SUPABASE_KEY` (we can store these in a `.env` file).
>    - If NO: I can generate the SQL schema for you to run in a fresh Supabase project. Let me know!
> 3. **Design**: The frontend will use React with beautiful Vanilla CSS (modern aesthetics, glassmorphism, smooth animations) per the guidelines.

## Proposed Changes

The project will be built in `c:\Users\USER\OneDrive\Project Tracking App`.

### Database Schema (Supabase PostgreSQL)
We will provide a SQL script to set up PostgreSQL database tables:
- `projects` (id, title, description, created_at, updated_at)
- `tasks` (id, project_id, title, description, status, created_at)

### Backend (Python / FastAPI)
A RESTful API to manage the database using the Supabase Python Client and interface with the AI provider.
#### [NEW] `backend/requirements.txt`
#### [NEW] `backend/main.py` (FastAPI app and routing)
#### [NEW] `backend/database.py` (Supabase client setup)
#### [NEW] `backend/models.py` (Pydantic models for request/response)
#### [NEW] `backend/ai_service.py` (AI integration logic)

### Frontend (React / Vite)
A Vite-powered React application with a strong focus on aesthetics and user experience.
#### [NEW] `frontend/package.json`
#### [NEW] `frontend/src/App.jsx`
#### [NEW] `frontend/src/index.css` (Premium Design System tokens and utilities)
#### [NEW] `frontend/src/components/Dashboard.jsx`
#### [NEW] `frontend/src/components/ProjectList.jsx`
#### [NEW] `frontend/src/components/TaskBoard.jsx`
#### [NEW] `frontend/src/api.js` (Axios or fetch utilities to communicate with FastAPI)

## Verification Plan

### Automated Tests
- We will write basic tests for the Python FastAPI endpoints using `pytest` and `httpx` to verify CRUD operations and AI endpoint structure.
  - Run with: `cd backend && pytest`

### Manual Verification
- We will run the frontend locally using `cd frontend && npm run dev`.
- We will run the backend locally using `cd backend && uvicorn main:app --reload`.
- E2E Test: Create a project from the UI, use the "AI Autogenerate Tasks" button, and verify the tasks appear in the Kanban board and are saved in Supabase.
