from pathlib import Path
from environ import Env

BASE_DIR = Path(__file__).resolve().parent.parent  # backend/

env = Env()
env.read_env(BASE_DIR.parent / ".env")  # root/.env
