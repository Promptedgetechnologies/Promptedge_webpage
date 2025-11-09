# Python Backend Setup Guide

## Quick Start

### 1. Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Run the Backend Server

**Windows:**
```bash
python run.py
```

**Linux/Mac:**
```bash
python3 run.py
```

Or directly:
```bash
uvicorn main:app --reload --port 8000
```

The API will be available at: `http://localhost:8001`

### 3. Enable Python Backend in Frontend

Create `.env.local` file in the root directory:

```env
NEXT_PUBLIC_USE_PYTHON_BACKEND=true
NEXT_PUBLIC_API_URL=http://localhost:8001
```

### 4. Test the API

Visit `http://localhost:8001/docs` to see the interactive API documentation (Swagger UI).

## API Endpoints

### Chat API
- **POST** `/api/chat`
- Request: `{ "messages": [...], "visitor_id": "..." }`
- Response: `{ "message": {...}, "visitor_id": "..." }`

### Demo Booking
- **POST** `/api/demo/booking`
- Request: `{ "name": "...", "email": "...", "date": "...", "time": "...", ... }`
- Response: `{ "success": true, "booking_id": "...", "message": "..." }`

### Health Check
- **GET** `/` or `/api/health`

## Features

✅ AI Chatbot with intelligent responses
✅ Demo booking system
✅ RESTful API design
✅ CORS enabled for frontend
✅ Auto-generated API documentation
✅ Modular bot architecture

## Project Structure

```
backend/
├── main.py          # FastAPI application
├── bot.py           # AI bot module with knowledge base
├── requirements.txt # Python dependencies
├── run.py          # Server runner
└── README.md       # Backend documentation
```

## Next Steps

- Add database integration (PostgreSQL/MongoDB)
- Add email notifications for bookings
- Integrate with OpenAI for enhanced responses
- Add authentication and rate limiting
- Deploy to production (AWS, Azure, GCP)

