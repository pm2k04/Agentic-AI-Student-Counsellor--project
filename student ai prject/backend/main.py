from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models import Course
from gemini_agent import ask_gemini
from fastapi.middleware.cors import CORSMiddleware
from stripe_payment import create_checkout_session



app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Get courses
@app.get("/courses")
def get_courses(db: Session = Depends(get_db)):

    courses = db.query(Course).all()

    return courses


# Chat endpoint
@app.post("/chat")
def chat(question: str, db: Session = Depends(get_db)):

    courses = db.query(Course).all()

    course_list = [
        {
            "name": c.name,
            "fees": c.fees,
            "duration": c.duration,
            "career": c.career_path
        }
        for c in courses
    ]

    answer = ask_gemini(question, course_list)

    return {"response": answer}


# Stripe payment endpoint
@app.post("/create-checkout/{course_id}")
def create_checkout(course_id: int, db: Session = Depends(get_db)):

    course = db.query(Course).filter(Course.id == course_id).first()

    if not course:
        return {"error": "Course not found"}

    checkout_url = create_checkout_session(course)

    return {"checkout_url": checkout_url}