import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.output_parsers import PydanticOutputParser
from langchain_core.prompts import PromptTemplate
from schemas import ResumeAnalysis

# Force load .env from the current directory
env_path = os.path.join(os.path.dirname(__file__), '.env')
load_dotenv(dotenv_path=env_path)

# Verify API key is present
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    # Try alternate name
    api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in environment. Please add it to your .env file.")

print(f"--- Pipeline initialized with key: {api_key[:5]}...{api_key[-5:]}")

llm = ChatGoogleGenerativeAI(
    model="gemini-flash-latest",
    temperature=0,
    google_api_key=api_key
)

print("--- Gemini LLM initialized Successfully ---")

parser = PydanticOutputParser(pydantic_object=ResumeAnalysis)


def analyze_resume(resume_text: str, job_description: str):

    prompt = PromptTemplate(
        template="""
You are an expert ATS resume analyzer.

Analyze the resume against the job description.

Resume:
{resume}

Job Description:
{jd}

{format_instructions}
""",
        input_variables=["resume", "jd"],
        partial_variables={
            "format_instructions": parser.get_format_instructions()
        },
    )

    chain = prompt | llm | parser

    result = chain.invoke({
        "resume": resume_text,
        "jd": job_description
    })

    return result
