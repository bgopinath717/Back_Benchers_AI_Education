from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(title="EduNova AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def read_root():
    return {"message": "Welcome to EduNova AI API"}

@app.post("/api/concept-coach")
def concept_coach(request: ChatRequest):
    return {"response": f"AI Concept Coach says: I noticed you asked about '{request.message}'. Let's break this down into digestible concepts..."}

@app.post("/api/feedback")
def get_feedback(request: dict):
    return {
        "scores": {
            "clarity": 85,
            "structure": 70,
            "logic": 90,
            "evidence": 80
        },
        "suggestions": [
            "Consider adding stronger topic sentences to your paragraphs.",
            "Your explanation logic is solid, but more evidence would bolster the argument."
        ]
    }

@app.get("/api/dashboard")
def get_dashboard_data():
    return {
        "mastery_level": 72,
        "readiness_score": 85,
        "weak_areas": ["Calculus", "World History"],
        "confidence_score": 88
    }
