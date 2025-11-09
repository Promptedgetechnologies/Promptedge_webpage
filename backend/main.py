"""
PromptEdge Backend API
FastAPI backend for AI chatbot and demo booking
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
from pydantic import BaseModel
from typing import List, Optional
import os
from dotenv import load_dotenv
from bot import PromptEdgeBot
from email_service import EmailService

load_dotenv()

# Initialize bot and email service
bot = PromptEdgeBot()
email_service = EmailService()

app = FastAPI(
    title="PromptEdge API",
    description="Backend API for PromptEdge AI Systems",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response Models
class Message(BaseModel):
    role: str
    text: str

class ChatRequest(BaseModel):
    messages: List[Message]
    visitor_id: Optional[str] = None

class ChatResponse(BaseModel):
    message: Message
    visitor_id: str

class DemoBooking(BaseModel):
    name: str
    email: str
    company: Optional[str] = None
    phone: Optional[str] = None
    message: Optional[str] = None
    date: str
    time: str

class DemoBookingResponse(BaseModel):
    success: bool
    booking_id: str
    message: str

# Knowledge base moved to bot.py

def generate_ai_response(query: str, conversation_history: List[Message]) -> str:
    """Generate intelligent response using bot"""
    # Convert Message objects to dict format for bot
    history = [{"role": msg.role, "text": msg.text} for msg in conversation_history]
    return bot.process_query(query, history)

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "ok",
        "service": "PromptEdge API",
        "version": "1.0.0"
    }

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Handle chat messages"""
    if not request.messages or len(request.messages) == 0:
        raise HTTPException(status_code=400, detail="Messages are required")
    
    last_message = request.messages[-1]
    if last_message.role != "user":
        raise HTTPException(status_code=400, detail="Last message must be from user")
    
    # Generate response using knowledge base
    response_text = generate_ai_response(last_message.text, request.messages)
    
    return ChatResponse(
        message=Message(role="assistant", text=response_text),
        visitor_id=request.visitor_id or f"visitor_{os.urandom(8).hex()}"
    )

@app.post("/api/demo/booking", response_model=DemoBookingResponse)
async def book_demo(booking: DemoBooking):
    """Handle demo bookings"""
    # Here you would typically save to database
    # For now, we'll just return success
    import uuid
    booking_id = str(uuid.uuid4())
    
    # Send confirmation email
    try:
        email_sent = email_service.send_booking_confirmation(booking)
        if not email_sent:
            raise HTTPException(status_code=500, detail="Failed to send confirmation email")
    except ValueError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to process booking")
    
    return DemoBookingResponse(
        success=True,
        booking_id=booking_id,
        message=f"Demo booking confirmed for {booking.date} at {booking.time}. Confirmation email sent to {booking.email}"
    )

@app.get("/api/health")
async def health():
    """Health check"""
    return {"status": "healthy", "service": "PromptEdge API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8001)

