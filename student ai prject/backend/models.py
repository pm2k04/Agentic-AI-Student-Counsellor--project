from sqlalchemy import Column, Integer, String
from database import Base

class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True)
    name = Column(String(255))
    fees = Column(Integer)
    duration = Column(String(100))
    eligibility = Column(String(255))
    career_path = Column(String(255))
