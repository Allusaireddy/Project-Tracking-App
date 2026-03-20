from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

from models import ProjectCreate, ProjectResponse, TaskCreate, TaskResponse, AiTaskRequest
from database import supabase
from ai_service import generate_tasks_for_project

app = FastAPI(title="Project Tracking API")

import os

# Setup CORS for the React frontend
allowed_origins = os.getenv("ALLOWED_ORIGINS", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Project Tracking API"}

# --- Projects ---

@app.post("/projects", response_model=ProjectResponse)
def create_project(project: ProjectCreate):
    try:
        res = supabase.table("projects").insert(project.dict()).execute()
        return res.data[0]
    except Exception as e:
        print(f"Project Build Error: {e}")
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/projects", response_model=List[ProjectResponse])
def get_projects(user_id: Optional[str] = None):
    try:
        query = supabase.table("projects").select("*").order("created_at", desc=False)
        if user_id:
            query = query.eq("user_id", user_id)
        res = query.execute()
        return res.data
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.delete("/projects/{project_id}")
def delete_project(project_id: str):
    try:
        res = supabase.table("projects").delete().eq("id", project_id).execute()
        return {"message": "Deleted successfully"}
    except Exception as e:
        print(f"Project Delete Error: {e}")
        raise HTTPException(status_code=400, detail=str(e))

# --- Tasks ---

@app.post("/tasks", response_model=TaskResponse)
def create_task(task: TaskCreate):
    try:
        res = supabase.table("tasks").insert(task.dict()).execute()
        return res.data[0]
    except Exception as e:
        print(f"Task Build Error: {e}")
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/tasks", response_model=List[TaskResponse])
def get_tasks(project_id: Optional[str] = None):
    try:
        query = supabase.table("tasks").select("*").order("created_at", desc=False)
        if project_id:
            query = query.eq("project_id", project_id)
        res = query.execute()
        return res.data
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

class TaskStatusUpdate(BaseModel):
    status: str

@app.put("/tasks/{task_id}", response_model=TaskResponse)
def update_task_status(task_id: str, update: TaskStatusUpdate):
    try:
        res = supabase.table("tasks").update({"status": update.status}).eq("id", task_id).execute()
        if not res.data:
            raise HTTPException(status_code=404, detail="Task not found")
        return res.data[0]
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.delete("/tasks/{task_id}")
def delete_task(task_id: str):
    try:
        res = supabase.table("tasks").delete().eq("id", task_id).execute()
        return {"message": "Deleted successfully"}
    except Exception as e:
        print(f"Task Delete Error: {e}")
        raise HTTPException(status_code=400, detail=str(e))

# --- AI Integration ---

@app.post("/projects/{project_id}/generate-tasks")
def auto_generate_tasks(project_id: str, request: AiTaskRequest):
    # Verify project exists
    try:
        project_res = supabase.table("projects").select("*").eq("id", project_id).execute()
        if not project_res.data:
            raise HTTPException(status_code=404, detail="Project not found")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    
    # Get suggested tasks from AI
    ai_tasks = generate_tasks_for_project(request.project_description)
    
    created_tasks = []
    for t in ai_tasks:
        task_in = {
            "project_id": project_id,
            "title": t.get("title", "Untitled Task"),
            "description": t.get("description", ""),
            "status": "todo"
        }
        try:
            res = supabase.table("tasks").insert(task_in).execute()
            if res.data:
                created_tasks.append(res.data[0])
        except Exception as e:
            print(f"Failed inserting auto task: {e}")
            
    return {"message": f"Generated {len(created_tasks)} tasks", "tasks": created_tasks}
