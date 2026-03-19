import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-1.5-flash")

def ask_gemini(question, courses):

    courses_text = "\n".join([
        f"Course: {c['name']}, Fees: {c['fees']}, Duration: {c['duration']}, Career: {c['career']}"
        for c in courses
    ])

    prompt = f"""
You are an expert student counsellor AI.

Student Question:
{question}

Available Courses:
{courses_text}

Instructions:
- Understand student background
- Suggest best matching course
- Explain reason
- Include Fees, Duration, Career
- Give clear recommendation

Answer format:
Recommended Course:
Fees:
Duration:
Career:
Reason:
"""

    response = model.generate_content(prompt)

    return response.text
