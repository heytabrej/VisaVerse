# DocFlow AI - Technical Architecture

## System Overview

DocFlow AI implements a modern three-tier architecture optimized for AI-powered document processing and visa requirement analysis.

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
│                    React + TypeScript                           │
│                                                                  │
│   ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│   │   Home   │  │  Upload  │  │   Reqs   │  │Dashboard │       │
│   └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│                                                                  │
│   ┌──────────────────────────────────────────────────────┐      │
│   │              Zustand State Management                 │      │
│   └──────────────────────────────────────────────────────┘      │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP/REST
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND API LAYER                          │
│                                                                  │
│  ┌─────────────────────┐      ┌─────────────────────┐          │
│  │   Express.js API    │      │   FastAPI AI        │          │
│  │   (Node.js)         │◄────►│   (Python)          │          │
│  │                     │      │                     │          │
│  │ • Document Upload   │      │ • Claude Vision     │          │
│  │ • Form Validation   │      │ • GPT-4 Analysis    │          │
│  │ • Progress Tracking │      │ • OCR Backup        │          │
│  │ • Chat Proxy        │      │                     │          │
│  └─────────────────────┘      └─────────────────────┘          │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                  │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  Local Store │  │   AWS S3     │  │  PostgreSQL  │          │
│  │  (MVP Demo)  │  │  (Prod Files)│  │  (Prod DB)   │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend Components

```
src/
├── pages/
│   ├── Home.tsx         # Hero + features + stats
│   ├── Upload.tsx       # Document upload with AI processing
│   ├── Requirements.tsx # Chatbot + checklist panel
│   ├── Form.tsx         # Pre-fill form assistant
│   └── Dashboard.tsx    # Progress tracking dashboard
├── components/
│   ├── ui/              # Reusable primitives (Button, Card, Input)
│   └── layout/          # Navigation, header, footer
├── services/
│   └── api.ts           # API service layer + mock fallbacks
├── store/
│   └── index.ts         # Zustand global state
└── types/
    └── index.ts         # TypeScript interfaces
```

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/documents/upload` | POST | Upload file to server |
| `/api/documents/process` | POST | AI document extraction |
| `/api/requirements/generate` | POST | Generate visa checklist |
| `/api/forms/validate` | POST | Form field validation |
| `/api/progress` | GET/PUT | User progress tracking |
| `/api/chat` | POST | AI chat assistant |

## Data Flow

### Document Processing Flow

```
User Upload → Multer → Local Storage → AI Service → Extracted Data → State
     │                                      │
     │         ┌────────────────────────────┘
     │         │
     │         ▼
     │   ┌──────────────┐
     │   │ Claude Vision │
     │   │    API        │
     │   └──────────────┘
     │         │
     │         ▼
     │   ┌──────────────┐
     │   │   Parsed     │
     │   │   JSON       │
     │   └──────────────┘
     │         │
     └─────────┼─────────► Zustand Store ─► UI Update
               │
               ▼
         localStorage
         (Persistence)
```

### Requirements Generation Flow

```
User Input (Country/Visa) 
        │
        ▼
    API Request
        │
        ▼
   ┌──────────────┐
   │   GPT-4      │
   │   Turbo      │
   └──────────────┘
        │
        ▼
   Structured Checklist
        │
        ├──► Cache (30 days)
        │
        └──► Client State ──► Checklist UI
```

## Security Considerations

- API keys stored in environment variables only
- File uploads validated (type, size)
- CORS configured for frontend origin
- No sensitive data in client-side storage
- HTTPS-only in production

## Scalability Notes

For production scaling:

1. **Database**: Replace in-memory storage with PostgreSQL
2. **Files**: Use AWS S3 or Cloudflare R2
3. **Cache**: Add Redis for requirements caching
4. **AI**: Implement rate limiting and queue processing
5. **CDN**: Deploy frontend to edge with Vercel/CloudFlare

## Environment Configuration

```
# Frontend
VITE_API_URL=http://localhost:3001

# Backend
PORT=3001
OPENAI_API_KEY=sk-...
CLAUDE_API_KEY=sk-ant-...

# AI Service (Python)
PORT=8000
CLAUDE_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
```
