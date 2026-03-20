import os
import json
import httpx
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

def generate_tasks_for_project(description: str) -> list:
    """Uses Gemini API (REST) to break down a project description into tasks."""
    if not GEMINI_API_KEY:
        return [{"title": "Setup Gemini AI", "description": "Add GEMINI_API_KEY to backend/.env file to see AI generated tasks."}]
        
    prompt = f"""
    Break down the following project description into 3-5 actionable tasks.
    Respond ONLY with a pure JSON array of objects. Each object must have 'title' and 'description' fields. Do not use Markdown backticks.
    
    Project Description:
    {description}
    """
    
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={GEMINI_API_KEY}"
    payload = {"contents": [{"parts": [{"text": prompt}]}]}
    
    try:
        response = httpx.post(url, json=payload, timeout=15.0)
        response.raise_for_status()
        data = response.json()
        
        text = data["candidates"][0]["content"]["parts"][0]["text"].strip()
        
        if text.startswith("```json"):
            text = text[7:]
        if text.startswith("```"):
            text = text[3:]
        if text.endswith("```"):
            text = text[:-3]
        text = text.strip()
        
        tasks = json.loads(text)
        return tasks
    except Exception as e:
        print(f"Error calling Gemini AI: {e}")
        return [{"title": "AI Error", "description": str(e)}]
