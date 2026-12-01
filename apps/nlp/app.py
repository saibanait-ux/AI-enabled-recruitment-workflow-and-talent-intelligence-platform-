from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Recruitment NLP Service")

SKILLS = [
    "python", "java", "sql", "javascript", "typescript",
    "react", "node.js", "fastapi", "django", "flask",
    "machine learning", "deep learning", "pandas",
    "numpy", "power bi", "excel", "aws", "docker",
    "git", "rest api", "data analysis"
]

class TextInput(BaseModel):
    text: str

class MatchInput(BaseModel):
    resume: str
    job_description: str

def extract(text):
    text = text.lower()
    return sorted({
        skill for skill in SKILLS
        if skill in text
    })

@app.get("/")
def home():
    return {"message": "Recruitment NLP service is running"}

@app.post("/extract-skills")
def extract_skills(data: TextInput):
    skills = extract(data.text)
    return {"skills": skills, "total_skills": len(skills)}

@app.post("/match-resume")
def match_resume(data: MatchInput):
    resume_skills = extract(data.resume)
    job_skills = extract(data.job_description)

    matched = sorted(set(resume_skills) & set(job_skills))
    missing = sorted(set(job_skills) - set(resume_skills))

    score = round(
        len(matched) / len(job_skills) * 100, 2
    ) if job_skills else 0

    return {
        "resume_skills": resume_skills,
        "required_skills": job_skills,
        "matched_skills": matched,
        "missing_skills": missing,
        "match_score": score
    }
  
