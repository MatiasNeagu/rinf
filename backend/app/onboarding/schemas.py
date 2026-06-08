from pydantic import BaseModel
from datetime import date, datetime
from app.onboarding.models import HardwareTier, OnboardingStatus, ApprovalAction


class OnboardingCreate(BaseModel):
    employee_name: str
    job_title: str
    start_date: date
    hardware_tier: HardwareTier


class ApprovalActionRequest(BaseModel):
    action: ApprovalAction
    comment: str | None = None


class OnboardingOut(BaseModel):
    id: int
    employee_name: str
    job_title: str
    start_date: date
    hardware_tier: HardwareTier
    status: OnboardingStatus
    created_by: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
