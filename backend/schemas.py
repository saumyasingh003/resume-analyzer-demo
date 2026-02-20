from pydantic import BaseModel, Field
from typing import List


class ResumeAnalysis(BaseModel):
    extracted_skills: List[str] = Field(
        description="Skills found in resume"
    )
    missing_skills: List[str] = Field(
        description="Important skills missing"
    )
    ats_score: int = Field(
        description="ATS compatibility score out of 100"
    )
    job_match_percentage: int = Field(
        description="Job match percentage"
    )
    summary: str = Field(
        description="Short candidate evaluation"
    )
