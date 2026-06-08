import enum
from sqlalchemy import Column, Integer, String, Enum, DateTime, func
from app.database import Base


class UserRole(enum.Enum):
    HR = "HR"
    MANAGER = "MANAGER"
    FINANCE = "FINANCE"
    IT = "IT"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    role = Column(Enum(UserRole), nullable=False)
    created_at = Column(DateTime, server_default=func.now())
