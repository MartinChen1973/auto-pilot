# Auto Gear Simulator

An autonomous driving simulation screen that displays the current gear position (P/R/N/D) of an automatic transmission and provides virtual buttons to change gears.

## Technology Stack

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS
- **Backend**: Python, FastAPI

## Prerequisites

- Node.js 18+
- Python 3.10+
- npm

## Running Locally

### 1. Start the Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`.

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:3000`.

### 3. Usage

Open `http://localhost:3000` in a browser. The gear display shows the current position (default: P). Click the P, R, N, or D buttons to change the gear. The display updates with a smooth transition animation.

## API Endpoints

| Method | Endpoint    | Description                    |
| ------ | ----------- | ------------------------------ |
| GET    | `/api/gear` | Return the current gear state  |
| POST   | `/api/gear` | Set the gear (body: `{"gear":"P"}`) |

## Project Structure

```
auto-pilot/
├── backend/
│   ├── main.py           # FastAPI app, gear endpoints
│   └── requirements.txt
├── frontend/
│   ├── app/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── GearDisplay.tsx
│   │   ├── GearButtons.tsx
│   │   └── SimulatorClient.tsx
│   ├── lib/
│   │   └── api.ts
│   └── next.config.ts
└── README.md
```

## Cloud Deployment

- **Frontend**: Deploy to Vercel (`vercel deploy`) or Netlify. Set `NEXT_PUBLIC_API_URL` to the deployed backend URL if the backend is on a different domain.
- **Backend**: Deploy to Railway, Render, or Fly.io. Update CORS `allow_origins` in `backend/main.py` to include the production frontend URL.
