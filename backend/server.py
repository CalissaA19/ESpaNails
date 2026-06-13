from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Annotated
from bson import ObjectId
from pydantic.functional_validators import BeforeValidator
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

ADMIN_TOKEN = os.environ.get('ADMIN_TOKEN', 'espa-admin-2025')

app = FastAPI(title="E Spa Nails API")
api_router = APIRouter(prefix="/api")


# -------- Helpers --------
def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def verify_admin(x_admin_token: Optional[str] = Header(default=None)):
    if x_admin_token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return True


# -------- Models --------
class BookingCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    phone: str = Field(..., min_length=5, max_length=40)
    email: Optional[str] = Field(default=None, max_length=200)
    service: str = Field(..., min_length=1, max_length=120)
    preferred_date: Optional[str] = Field(default=None, max_length=40)
    preferred_time: Optional[str] = Field(default=None, max_length=40)
    notes: Optional[str] = Field(default=None, max_length=2000)


class Booking(BookingCreate):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: str = Field(default_factory=now_iso)


class VIPSignupCreate(BaseModel):
    name: Optional[str] = Field(default=None, max_length=120)
    phone: Optional[str] = Field(default=None, max_length=40)
    email: Optional[str] = Field(default=None, max_length=200)
    source: Optional[str] = Field(default="vip_section", max_length=60)


class VIPSignup(VIPSignupCreate):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: str = Field(default_factory=now_iso)


# -------- Public routes --------
@api_router.get("/")
async def root():
    return {"message": "E Spa Nails API", "status": "ok"}


@api_router.post("/bookings", response_model=Booking)
async def create_booking(payload: BookingCreate):
    booking = Booking(**payload.model_dump())
    await db.bookings.insert_one(booking.model_dump())
    return booking


@api_router.post("/vip-signups", response_model=VIPSignup)
async def create_vip_signup(payload: VIPSignupCreate):
    if not payload.phone and not payload.email:
        raise HTTPException(status_code=400, detail="Phone or email is required")
    signup = VIPSignup(**payload.model_dump())
    await db.vip_signups.insert_one(signup.model_dump())
    return signup


# -------- Admin routes --------
@api_router.get("/admin/bookings", response_model=List[Booking])
async def list_bookings(_: bool = Depends(verify_admin)):
    docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return docs


@api_router.get("/admin/vip-signups", response_model=List[VIPSignup])
async def list_vip_signups(_: bool = Depends(verify_admin)):
    docs = await db.vip_signups.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return docs


@api_router.get("/admin/stats")
async def admin_stats(_: bool = Depends(verify_admin)):
    bookings_count = await db.bookings.count_documents({})
    vip_count = await db.vip_signups.count_documents({})
    return {"bookings": bookings_count, "vip_signups": vip_count}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
