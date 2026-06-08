import enum
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, Enum, ForeignKey, func
from sqlalchemy.orm import relationship
from app.database import Base


class HardwareTier(enum.Enum):
    STANDARD = "STANDARD"
    PREMIUM = "PREMIUM"


class OnboardingStatus(enum.Enum):
    PENDING_MANAGER_REVIEW = "PENDING_MANAGER_REVIEW"
    PENDING_FINANCE_REVIEW = "PENDING_FINANCE_REVIEW"
    PENDING_IT_REVIEW = "PENDING_IT_REVIEW"
    NEEDS_REWORK = "NEEDS_REWORK"
    COMPLETED = "COMPLETED"


class ApprovalAction(enum.Enum):
    APPROVE = "APPROVE"
    REJECT = "REJECT"
    RESUBMIT = "RESUBMIT"


class OnboardingRequest(Base):
    __tablename__ = "onboarding_requests"

    id = Column(Integer, primary_key=True)
    employee_name = Column(String(100), nullable=False)
    job_title = Column(String(100), nullable=False)
    start_date = Column(DateTime, nullable=False)
    hardware_tier = Column(Enum(HardwareTier), nullable=False)
    status = Column(Enum(OnboardingStatus), nullable=False, default=OnboardingStatus.PENDING_MANAGER_REVIEW)
    created_by = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    history = relationship("ApprovalHistory", back_populates="request")


class ApprovalHistory(Base):
    __tablename__ = "approval_history"

    id = Column(Integer, primary_key=True)
    request_id = Column(Integer, ForeignKey("onboarding_requests.id"), nullable=False)
    performed_by = Column(Integer, ForeignKey("users.id"), nullable=False)
    action = Column(Enum(ApprovalAction), nullable=False)
    from_status = Column(Enum(OnboardingStatus), nullable=False)
    to_status = Column(Enum(OnboardingStatus), nullable=False)
    comment = Column(Text)
    created_at = Column(DateTime, server_default=func.now())

    request = relationship("OnboardingRequest", back_populates="history")
