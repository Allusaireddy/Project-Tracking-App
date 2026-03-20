import os
from dotenv import load_dotenv
from supabase import create_client, Client

# override=True ensures it strictly uses .env instead of any broken variables hovering in the terminal
load_dotenv(override=True)

SUPABASE_URL = os.getenv("SUPABASE_URL", "").strip()
SUPABASE_KEY = os.getenv("SUPABASE_KEY", "").strip()

# Clean up any accidental quotes around the URL
if SUPABASE_URL.startswith('"') or SUPABASE_URL.startswith("'"):
    SUPABASE_URL = SUPABASE_URL[1:-1]
if SUPABASE_KEY.startswith('"') or SUPABASE_KEY.startswith("'"):
    SUPABASE_KEY = SUPABASE_KEY[1:-1]

print(f"--- SERVER RELOADED! Loaded Database URL: '{SUPABASE_URL}' ---")

# Fallback to prevent immediate crash if URL is still completely invalid
safe_url = SUPABASE_URL if SUPABASE_URL.startswith("http") else "http://localhost:8000"
safe_key = SUPABASE_KEY if SUPABASE_KEY else "dummy_key"

supabase: Client = create_client(safe_url, safe_key)
