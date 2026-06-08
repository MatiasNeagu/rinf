from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from app.database import get_db
from app.onboarding.schemas import OnboardingCreate, OnboardingOut, ApprovalActionRequest
from app.onboarding import service

router = APIRouter(prefix="/onboarding", tags=["onboarding"])


def get_current_user_id(x_user_id: int = Header(...)) -> int:
    return x_user_id


@router.post("/", response_model=OnboardingOut)
def create_onboarding(data: OnboardingCreate, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    return service.create_request(db, data, user_id=user_id)


@router.get("/", response_model=list[OnboardingOut])
def list_onboarding(db: Session = Depends(get_db)):
    return service.get_requests(db)


@router.get("/{id}", response_model=OnboardingOut)
def get_onboarding(id: int, db: Session = Depends(get_db)):
    request = service.get_request(db, id)
    if not request:
        raise HTTPException(status_code=404, detail="Not found")
    return request


@router.post("/{id}/action", response_model=OnboardingOut)
def approve_onboarding(id: int, data: ApprovalActionRequest, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    try:
        return service.process_action(db, id, data, user_id=user_id)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.put("/{id}", response_model=OnboardingOut)
def update_onboarding(id: int, data: OnboardingCreate, db: Session = Depends(get_db), user_id: int = Depends(get_current_user_id)):
    try:
        return service.update_request(db, id, data)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
