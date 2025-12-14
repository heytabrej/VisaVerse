"""
DocFlow AI Service - FastAPI Application
Handles AI-powered document processing and requirement generation
"""

import os
import base64
import json
from typing import Optional
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="DocFlow AI Service",
    description="AI-powered document processing for visa applications",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===== MODELS =====

class DocumentProcessRequest(BaseModel):
    image_base64: Optional[str] = None
    image_url: Optional[str] = None

class RequirementsRequest(BaseModel):
    origin: str
    destination: str
    visa_type: str
    profile: Optional[dict] = None

class ExtractedData(BaseModel):
    document_type: str
    full_name: Optional[str] = None
    document_number: Optional[str] = None
    issue_date: Optional[str] = None
    expiry_date: Optional[str] = None
    issuing_country: Optional[str] = None
    nationality: Optional[str] = None
    date_of_birth: Optional[str] = None
    gender: Optional[str] = None
    confidence: float
    additional_info: Optional[dict] = None

# ===== ROUTES =====

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok", "service": "docflow-ai"}

@app.post("/process-document")
async def process_document(file: UploadFile = File(...)):
    """
    Process an uploaded document using AI Vision
    Extracts structured data from passports, diplomas, etc.
    """
    try:
        # Read file content
        content = await file.read()
        
        # In production, call Claude Vision API here
        # For demo, return mock extracted data
        
        # Determine document type from filename
        filename_lower = file.filename.lower() if file.filename else ""
        
        if "passport" in filename_lower:
            doc_type = "passport"
        elif "diploma" in filename_lower or "degree" in filename_lower:
            doc_type = "diploma"
        elif "bank" in filename_lower or "statement" in filename_lower:
            doc_type = "bank_statement"
        else:
            doc_type = "other"
        
        # Mock extracted data
        extracted = ExtractedData(
            document_type=doc_type,
            full_name="John Michael Smith",
            document_number="AB1234567" if doc_type == "passport" else "DOC-2024-001",
            issue_date="2020-03-15",
            expiry_date="2030-03-14",
            issuing_country="United States",
            nationality="American",
            date_of_birth="1990-05-20",
            gender="Male",
            confidence=0.95,
            additional_info={"place_of_birth": "New York, USA"}
        )
        
        return {"success": True, "data": extracted.model_dump()}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/process-document-base64")
async def process_document_base64(request: DocumentProcessRequest):
    """
    Process a document from base64 encoded image
    """
    try:
        if not request.image_base64:
            raise HTTPException(status_code=400, detail="image_base64 is required")
        
        # In production, decode and send to Claude Vision API
        # For demo, return mock data
        
        extracted = ExtractedData(
            document_type="passport",
            full_name="John Michael Smith",
            document_number="AB1234567",
            issue_date="2020-03-15",
            expiry_date="2030-03-14",
            issuing_country="United States",
            nationality="American",
            date_of_birth="1990-05-20",
            gender="Male",
            confidence=0.95,
            additional_info={"place_of_birth": "New York, USA"}
        )
        
        return {"success": True, "data": extracted.model_dump()}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate-requirements")
async def generate_requirements(request: RequirementsRequest):
    """
    Generate personalized visa requirements using LLM
    """
    try:
        # In production, call GPT-4 or Claude for intelligent requirement generation
        # For demo, return comprehensive mock checklist
        
        checklist = {
            "origin": request.origin,
            "destination": request.destination,
            "visa_type": request.visa_type,
            "estimated_timeline": "4-8 weeks",
            "estimated_cost": "$190 - $350",
            "processing_time": "15-30 business days",
            "success_rate": "87%",
            "notes": f"Requirements for {request.visa_type} visa to {request.destination} from {request.origin}. Processing times may vary based on application volume and individual circumstances.",
            "checklist": [
                {"id": "1", "item": "Valid passport (at least 6 months validity beyond travel date)", "priority": "high", "category": "documents", "is_completed": False},
                {"id": "2", "item": "Completed visa application form (DS-160 or equivalent)", "priority": "high", "category": "forms", "is_completed": False},
                {"id": "3", "item": "Two recent passport-size photographs (2x2 inches)", "priority": "high", "category": "documents", "is_completed": False},
                {"id": "4", "item": "Proof of financial means - 3 months bank statements", "priority": "high", "category": "documents", "is_completed": False},
                {"id": "5", "item": "Employment verification letter from current employer", "priority": "medium", "category": "documents", "is_completed": False},
                {"id": "6", "item": "Travel itinerary or confirmed flight reservation", "priority": "medium", "category": "documents", "is_completed": False},
                {"id": "7", "item": "Hotel booking confirmation for duration of stay", "priority": "medium", "category": "documents", "is_completed": False},
                {"id": "8", "item": "Comprehensive travel insurance policy", "priority": "medium", "category": "documents", "is_completed": False},
                {"id": "9", "item": "Visa application fee payment ($160 USD)", "priority": "high", "category": "fees", "is_completed": False},
                {"id": "10", "item": "Biometric appointment at visa center", "priority": "medium", "category": "interview", "is_completed": False},
                {"id": "11", "item": "Medical examination certificate (if required)", "priority": "low", "category": "medical", "is_completed": False},
                {"id": "12", "item": "Police clearance certificate from home country", "priority": "medium", "category": "documents", "is_completed": False},
                {"id": "13", "item": "Proof of ties to home country (property, family)", "priority": "medium", "category": "documents", "is_completed": False},
                {"id": "14", "item": "Cover letter explaining purpose of visit", "priority": "low", "category": "documents", "is_completed": False},
            ]
        }
        
        return {"success": True, "data": checklist}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/chat")
async def chat(message: str, context: Optional[dict] = None):
    """
    AI chat for visa requirement questions
    """
    try:
        # In production, call GPT-4 or Claude for conversational AI
        # For demo, return contextual mock responses
        
        lower_message = message.lower()
        
        if "canada" in lower_message and "work" in lower_message:
            response = """For a **Canadian Work Visa**, you'll need:

**Primary Documents:**
• Valid passport (minimum 6 months validity)
• Job offer from Canadian employer
• Labour Market Impact Assessment (LMIA)
• Proof of qualifications and experience

**Processing Time:** 4-12 weeks
**Cost:** CAD $155 + biometrics CAD $85

Would you like me to generate a detailed checklist?"""
        
        elif "document" in lower_message or "upload" in lower_message:
            response = """You can upload documents using our **Document Upload** feature. We support:

• Passports (JPEG, PNG, PDF)
• Diplomas & Certificates
• Bank Statements
• Employment Letters
• Identity Photos

Our AI will automatically extract key information from your documents with 95%+ accuracy."""
        
        else:
            response = """I'm here to help with your visa application! You can:

1. **Upload documents** - I'll extract key information automatically
2. **Get requirements** - Tell me your destination country and visa type
3. **Fill forms** - I'll pre-populate with your extracted data

What would you like to do?"""
        
        return {"success": True, "data": {"response": response}}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ===== PRODUCTION AI FUNCTIONS (COMMENTED FOR DEMO) =====

"""
# Uncomment and configure these for production use with real AI APIs

import anthropic
from openai import OpenAI

# Initialize clients
claude_client = anthropic.Anthropic(api_key=os.getenv("CLAUDE_API_KEY"))
openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

async def process_document_with_claude(image_base64: str) -> dict:
    '''Process document using Claude Vision API'''
    
    message = claude_client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "image",
                        "source": {
                            "type": "base64",
                            "media_type": "image/jpeg",
                            "data": image_base64
                        }
                    },
                    {
                        "type": "text",
                        "text": '''Analyze this document and extract the following in JSON format:
                        {
                            "documentType": "passport|diploma|bankStatement|employmentLetter|other",
                            "fullName": "",
                            "documentNumber": "",
                            "issueDate": "YYYY-MM-DD",
                            "expiryDate": "YYYY-MM-DD",
                            "issuingCountry": "",
                            "nationality": "",
                            "dateOfBirth": "YYYY-MM-DD",
                            "gender": "",
                            "additionalInfo": {}
                        }'''
                    }
                ]
            }
        ]
    )
    
    return json.loads(message.content[0].text)

async def generate_requirements_with_gpt4(origin: str, destination: str, visa_type: str, profile: dict) -> dict:
    '''Generate visa requirements using GPT-4'''
    
    prompt = f'''
    Create a detailed visa application checklist for:
    - Origin Country: {origin}
    - Destination Country: {destination}
    - Visa Type: {visa_type}
    - Applicant Profile: {json.dumps(profile) if profile else "General applicant"}
    
    Return as JSON with:
    {{
        "checklist": [
            {{"item": "...", "priority": "high|medium|low", "category": "documents|forms|fees|interview|medical"}},
            ...
        ],
        "estimatedTimeline": "X weeks",
        "estimatedCost": "$X-$Y",
        "processingTime": "X-Y business days",
        "notes": "..."
    }}
    '''
    
    response = openai_client.chat.completions.create(
        model="gpt-4-turbo",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7,
        response_format={"type": "json_object"}
    )
    
    return json.loads(response.choices[0].message.content)
"""

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
