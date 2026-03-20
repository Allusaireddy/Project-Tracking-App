from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    status: Optional[str] = "todo"
    assignee: Optional[str] = None
    due_date: Optional[str] = None

class TaskCreate(TaskBase):
    project_id: str

class TaskResponse(TaskBase):
    id: str
    project_id: str
    created_at: datetime
    
class ProjectBase(BaseModel):
    title: str
    description: Optional[str] = None
    user_id: Optional[str] = None

class ProjectCreate(ProjectBase):
    pass

class ProjectResponse(ProjectBase):
    id: str
    created_at: datetime
    updated_at: datetime
    
class AiTaskRequest(BaseModel):
    project_description: str
