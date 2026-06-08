from sqlalchemy.orm import Session
from app.onboarding.models import OnboardingRequest, ApprovalHistory, OnboardingStatus, ApprovalAction, HardwareTier
from app.onboarding.schemas import OnboardingCreate, ApprovalActionRequest


def create_request(db: Session, data: OnboardingCreate, user_id: int):
    request = OnboardingRequest(**data.model_dump(), created_by=user_id)
    db.add(request)
    db.commit()
    db.refresh(request)
    return request


def get_requests(db: Session):
    return db.query(OnboardingRequest).all()


def get_request(db: Session, request_id: int):
    return db.query(OnboardingRequest).filter(OnboardingRequest.id == request_id).first()


def _next_status(request: OnboardingRequest, action: ApprovalAction) -> OnboardingStatus:
    if action == ApprovalAction.REJECT:
        return OnboardingStatus.NEEDS_REWORK
    if action == ApprovalAction.RESUBMIT:
        return OnboardingStatus.PENDING_MANAGER_REVIEW
    if action == ApprovalAction.APPROVE:
        if request.status == OnboardingStatus.PENDING_MANAGER_REVIEW:
            if request.hardware_tier == HardwareTier.PREMIUM:
                return OnboardingStatus.PENDING_FINANCE_REVIEW
            return OnboardingStatus.PENDING_IT_REVIEW
        if request.status == OnboardingStatus.PENDING_FINANCE_REVIEW:
            return OnboardingStatus.PENDING_IT_REVIEW
        if request.status == OnboardingStatus.PENDING_IT_REVIEW:
            return OnboardingStatus.COMPLETED
    raise ValueError(f"Nu se poate face APPROVE din starea {request.status}")


def process_action(db: Session, request_id: int, data: ApprovalActionRequest, user_id: int):
    request = get_request(db, request_id)
    if not request:
        raise ValueError("Request not found")

    from_status = request.status
    to_status = _next_status(request, data.action)
    request.status = to_status

    history_entry = ApprovalHistory(
        request_id=request_id,
        performed_by=user_id,
        action=data.action,
        from_status=from_status,
        to_status=to_status,
        comment=data.comment,
    )

    db.add(history_entry)
    db.commit()
    db.refresh(request)
    return request

def update_request(db: Session, request_id: int, data: OnboardingCreate):
    request = get_request(db, request_id)
    if not request:
        raise ValueError("Request not found")
    if request.status != OnboardingStatus.NEEDS_REWORK:
        raise ValueError("Cererea nu poate fi editata in aceasta stare")

    request.employee_name = data.employee_name
    request.job_title = data.job_title
    request.start_date = data.start_date
    request.hardware_tier = data.hardware_tier
    request.status = OnboardingStatus.PENDING_MANAGER_REVIEW

    db.commit()
    db.refresh(request)
    return request
