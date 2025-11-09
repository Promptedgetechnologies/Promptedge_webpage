# PromptEdge Technologies

A modern Next.js marketing website with an integrated AI chat assistant for PromptEdge Technologies.

## Features

- 🎨 **Modern Marketing Site** - Beautiful landing page showcasing enterprise AI solutions
- 💬 **AI Chat Assistant** - Interactive "Prompt" chat widget with intelligent responses
- 🚀 **Full-Stack Integration** - Backend API routes with knowledge-based responses
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Next.js 16** - Built with the latest Next.js App Router and React 19

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
promptedgetech/
├── src/
│   └── app/
│       ├── api/
│       │   └── chat/
│       │       └── route.ts      # Backend API endpoint for chat
│       ├── page.tsx               # Main landing page
│       └── layout.tsx             # Root layout
├── components/
│   └── PromptChat.tsx             # Chat widget component
└── package.json
```

## Python Backend

The project includes a Python FastAPI backend for enhanced AI capabilities:

### Setup Python Backend

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the server:
```bash
python run.py
```

The API will be available at `http://localhost:8001`

### Enable Python Backend

Create `.env.local` in the root directory:
```env
NEXT_PUBLIC_USE_PYTHON_BACKEND=true
NEXT_PUBLIC_API_URL=http://localhost:8001
```

## Chat API

The chat widget can use either:
- **Next.js API route** (`/api/chat`) - Default
- **Python FastAPI backend** (`http://localhost:8000/api/chat`) - When enabled

Both handle:
- User messages and generate intelligent responses
- Knowledge base covering products, services, pricing, industries, and more
- Supports visitor tracking for conversation continuity
- Includes error handling and loading states

### API Endpoint

**POST** `/api/chat`

Request body:
```json
{
  "messages": [
    { "role": "user", "text": "What are your pricing plans?" }
  ],
  "visitor_id": "visitor_123"
}
```

Response:
```json
{
  "message": {
    "role": "assistant",
    "text": "Our Growth plan starts at ₹14,999/month..."
  },
  "visitor_id": "visitor_123"
}
```

## Building for Production

```bash
npm run build
npm start
```

This will create an optimized production build ready for deployment.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
"# Promptedge_webpage" 
