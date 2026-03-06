"""
Auto Gear Simulator - FastAPI backend.
Exposes REST endpoints for gear state (P/R/N/D).
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Literal

app = FastAPI(title="Auto Gear Simulator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

## ⬇️ In-memory gear state (single-user MVP)
GEARS = ("P", "R", "N", "D")
_current_gear: str = "P"


class GearRequest(BaseModel):
    gear: Literal["P", "R", "N", "D"]


class GearResponse(BaseModel):
    gear: Literal["P", "R", "N", "D"]


@app.get("/api/gear", response_model=GearResponse)
def get_gear() -> GearResponse:
    """Return the current gear position."""
    return GearResponse(gear=_current_gear)


@app.post("/api/gear", response_model=GearResponse)
def set_gear(req: GearRequest) -> GearResponse:
    """Update the gear position and return the new state."""
    global _current_gear
    if req.gear not in GEARS:
        raise HTTPException(status_code=400, detail=f"Invalid gear: {req.gear}")
    _current_gear = req.gear
    return GearResponse(gear=_current_gear)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
