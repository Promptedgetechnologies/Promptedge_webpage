# PromptEdge Backend API

Python FastAPI backend for PromptEdge AI Systems.

## Features

- AI Chatbot API with intelligent responses
- Demo booking system
- RESTful API endpoints
- CORS enabled for frontend integration

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Copy `.env.example` to `.env` and configure:
```bash
cp .env.example .env
```

3. Run the server:
```bash
python main.py
```

Or with uvicorn:
```bash
uvicorn main:app --reload --port 8000
```

## API Endpoints

### Chat API
- **POST** `/api/chat` - Chat with AI assistant
- Request body: `{ "messages": [...], "visitor_id": "..." }`
- Response: `{ "message": {...}, "visitor_id": "..." }`

### Demo Booking
- **POST** `/api/demo/booking` - Book a demo
- Request body: `{ "name": "...", "email": "...", "date": "...", "time": "...", ... }`
- Response: `{ "success": true, "booking_id": "...", "message": "..." }`

### Health Check
- **GET** `/` - Root endpoint
- **GET** `/api/health` - Health check

## Development

The API runs on `http://localhost:8000` by default.

API documentation available at `http://localhost:8000/docs` (Swagger UI).

