from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.onboarding import router as onboarding_router
from app.onboarding import models as onboarding_models
from app.users import models as user_models
from app.users.router import router as users_router

app = FastAPI(title="Employee Onboarding System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(onboarding_router.router)
app.include_router(users_router)
