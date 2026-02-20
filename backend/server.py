from fastapi import FastAPI, APIRouter, HTTPException, Depends, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone

from auth import create_access_token, verify_token, hash_password, verify_password

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

RAZORPAY_KEY_ID = os.environ.get('RAZORPAY_KEY_ID', '')
RAZORPAY_KEY_SECRET = os.environ.get('RAZORPAY_KEY_SECRET', '')
razorpay_client = None
if RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET:
    import razorpay
    razorpay_client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ============ MODELS ============

class RoomCreate(BaseModel):
    name: str
    category: str
    description: str
    price_per_night: int
    amenities: List[str] = []
    images: List[str] = []
    max_guests: int = 2
    available: bool = True

class RoomUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    price_per_night: Optional[int] = None
    amenities: Optional[List[str]] = None
    images: Optional[List[str]] = None
    max_guests: Optional[int] = None
    available: Optional[bool] = None

class BookingCreate(BaseModel):
    room_id: str
    guest_name: str
    guest_email: str
    guest_phone: str
    check_in: str
    check_out: str
    guests: int = 1
    special_requests: str = ""

class ReservationCreate(BaseModel):
    name: str
    email: str
    phone: str
    date: str
    time: str
    guests: int = 2
    special_requests: str = ""

class EventInquiryCreate(BaseModel):
    name: str
    email: str
    phone: str
    event_type: str
    preferred_date: str
    estimated_guests: int
    message: str = ""

class ContactCreate(BaseModel):
    name: str
    email: str
    phone: str = ""
    message: str

class NewsletterCreate(BaseModel):
    email: str

class AdminLogin(BaseModel):
    email: str
    password: str

# ============ AUTH DEPENDENCY ============

async def get_current_admin(request: Request):
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = auth_header.split(" ")[1]
    payload = verify_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    return payload

# ============ SEED DATA ============

async def seed_database():
    rooms_count = await db.rooms.count_documents({})
    if rooms_count == 0:
        rooms = [
            {
                "id": str(uuid.uuid4()),
                "name": "Deluxe Room",
                "category": "deluxe",
                "description": "A beautifully appointed room featuring modern amenities and elegant decor. Enjoy a restful stay with plush bedding, a rain shower, and a curated minibar. Perfect for solo travelers or couples seeking comfort.",
                "price_per_night": 4999,
                "amenities": ["Free WiFi", "Air Conditioning", "Smart TV", "Room Service", "Tea/Coffee Maker", "Rain Shower", "Safe Deposit Box"],
                "images": [
                    "https://images.unsplash.com/photo-1736601832267-e78c0db23b3f",
                    "https://images.pexels.com/photos/6466484/pexels-photo-6466484.jpeg"
                ],
                "max_guests": 2,
                "available": True,
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Executive Suite",
                "category": "executive",
                "description": "A spacious suite with a separate living area and stunning city views. Ideal for business travelers and those who appreciate extra space and luxury. Features premium furnishings and exclusive lounge access.",
                "price_per_night": 8999,
                "amenities": ["Free WiFi", "Air Conditioning", "Smart TV", "Mini Bar", "Room Service", "Living Area", "City View", "Bathrobe & Slippers", "Lounge Access"],
                "images": [
                    "https://images.pexels.com/photos/18285947/pexels-photo-18285947.jpeg",
                    "https://images.unsplash.com/photo-1736601832267-e78c0db23b3f"
                ],
                "max_guests": 3,
                "available": True,
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Royal Family Suite",
                "category": "family",
                "description": "Our grandest accommodation featuring two bedrooms, a kitchenette, and a sprawling living area. Designed for families and groups who desire the ultimate in space and luxury during their celebration stay.",
                "price_per_night": 12999,
                "amenities": ["Free WiFi", "Air Conditioning", "Smart TV", "Mini Bar", "Room Service", "Living Area", "Kitchenette", "2 Bedrooms", "City View", "Bathrobe & Slippers", "Private Balcony"],
                "images": [
                    "https://images.pexels.com/photos/6466484/pexels-photo-6466484.jpeg",
                    "https://images.pexels.com/photos/18285947/pexels-photo-18285947.jpeg"
                ],
                "max_guests": 5,
                "available": True,
                "created_at": datetime.now(timezone.utc).isoformat()
            }
        ]
        await db.rooms.insert_many(rooms)
        logger.info("Seeded 3 rooms")

    menu_count = await db.menu_items.count_documents({})
    if menu_count == 0:
        menu_items = [
            {"id": str(uuid.uuid4()), "name": "Paneer Tikka", "description": "Marinated cottage cheese grilled to perfection in tandoor", "price": 299, "category": "starters", "image_url": "https://images.pexels.com/photos/35420084/pexels-photo-35420084.jpeg", "available": True},
            {"id": str(uuid.uuid4()), "name": "Tandoori Prawns", "description": "Jumbo prawns marinated in aromatic spices and chargrilled", "price": 499, "category": "starters", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Veg Spring Rolls", "description": "Crispy rolls stuffed with fresh vegetables and herbs", "price": 249, "category": "starters", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Chicken Seekh Kebab", "description": "Minced chicken kebabs with fresh mint and spices", "price": 399, "category": "starters", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Butter Chicken", "description": "Tender chicken in a rich, creamy tomato-butter gravy", "price": 449, "category": "main_course", "image_url": "https://images.pexels.com/photos/29626023/pexels-photo-29626023.jpeg", "available": True},
            {"id": str(uuid.uuid4()), "name": "Dal Makhani", "description": "Black lentils slow-cooked overnight with cream and butter", "price": 349, "category": "main_course", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Paneer Butter Masala", "description": "Cottage cheese cubes in a velvety, spiced tomato gravy", "price": 399, "category": "main_course", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Biryani Royale", "description": "Fragrant basmati rice layered with saffron and tender meats", "price": 499, "category": "main_course", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Gulab Jamun", "description": "Soft milk dumplings soaked in rose-scented sugar syrup", "price": 199, "category": "desserts", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Ras Malai", "description": "Delicate cottage cheese discs in saffron-infused milk", "price": 249, "category": "desserts", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Chocolate Lava Cake", "description": "Warm chocolate cake with a molten center, served with ice cream", "price": 299, "category": "desserts", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Classic Mojito", "description": "Fresh lime, mint, and soda with a hint of sweetness", "price": 349, "category": "beverages", "image_url": "https://images.pexels.com/photos/8916535/pexels-photo-8916535.jpeg", "available": True},
            {"id": str(uuid.uuid4()), "name": "Blue Lagoon", "description": "A refreshing blend of blue curacao, citrus, and soda", "price": 399, "category": "beverages", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Mango Lassi", "description": "Creamy yogurt blended with ripe Alphonso mangoes", "price": 199, "category": "beverages", "image_url": "", "available": True},
            {"id": str(uuid.uuid4()), "name": "Espresso Martini", "description": "Bold espresso shaken with vodka and coffee liqueur", "price": 499, "category": "beverages", "image_url": "", "available": True},
        ]
        await db.menu_items.insert_many(menu_items)
        logger.info("Seeded menu items")

    testimonial_count = await db.testimonials.count_documents({})
    if testimonial_count == 0:
        testimonials = [
            {"id": str(uuid.uuid4()), "name": "Priya Sharma", "rating": 5, "comment": "The rooftop lounge is absolutely breathtaking. Perfect for a date night with stunning city views and the live saxophone was a beautiful touch.", "source": "Google", "featured": True},
            {"id": str(uuid.uuid4()), "name": "Rajesh Kapoor", "rating": 5, "comment": "The Executive Suite exceeded our expectations. World-class amenities and impeccable service. The staff made us feel truly special.", "source": "TripAdvisor", "featured": True},
            {"id": str(uuid.uuid4()), "name": "Sneha & Vikram Patel", "rating": 5, "comment": "We hosted our wedding reception here and it was magical. The decor, the food, the ambiance - everything was absolutely perfect.", "source": "Google", "featured": True},
            {"id": str(uuid.uuid4()), "name": "Ananya Mehta", "rating": 5, "comment": "The fine dining experience is unmatched. Every dish is a masterpiece. The Biryani Royale is to die for!", "source": "Zomato", "featured": True},
        ]
        await db.testimonials.insert_many(testimonials)
        logger.info("Seeded testimonials")

    admin_count = await db.admins.count_documents({})
    if admin_count == 0:
        admin = {
            "id": str(uuid.uuid4()),
            "email": "admin@utsav.com",
            "password": hash_password("UtsavAdmin@2024"),
            "name": "Utsav Admin",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.admins.insert_one(admin)
        logger.info("Seeded default admin: admin@utsav.com / UtsavAdmin@2024")

@app.on_event("startup")
async def startup():
    await seed_database()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

# ============ PUBLIC ROUTES ============

@api_router.get("/")
async def root():
    return {"message": "Utsav Hotel Rooftop Lounge API", "status": "running"}

@api_router.get("/rooms")
async def get_rooms(category: Optional[str] = None):
    query = {}
    if category:
        query["category"] = category
    rooms = await db.rooms.find(query, {"_id": 0}).to_list(100)
    return rooms

@api_router.get("/rooms/{room_id}")
async def get_room(room_id: str):
    room = await db.rooms.find_one({"id": room_id}, {"_id": 0})
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    return room

@api_router.post("/bookings")
async def create_booking(booking: BookingCreate):
    room = await db.rooms.find_one({"id": booking.room_id}, {"_id": 0})
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")

    check_in = datetime.fromisoformat(booking.check_in)
    check_out = datetime.fromisoformat(booking.check_out)
    nights = (check_out - check_in).days
    if nights <= 0:
        raise HTTPException(status_code=400, detail="Check-out must be after check-in")

    total_amount = room["price_per_night"] * nights

    booking_doc = {
        "id": str(uuid.uuid4()),
        "room_id": booking.room_id,
        "room_name": room["name"],
        "guest_name": booking.guest_name,
        "guest_email": booking.guest_email,
        "guest_phone": booking.guest_phone,
        "check_in": booking.check_in,
        "check_out": booking.check_out,
        "nights": nights,
        "guests": booking.guests,
        "special_requests": booking.special_requests,
        "total_amount": total_amount,
        "payment_status": "pending",
        "payment_id": "",
        "status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.bookings.insert_one(booking_doc)
    result = await db.bookings.find_one({"id": booking_doc["id"]}, {"_id": 0})
    return result

@api_router.get("/bookings/{booking_id}")
async def get_booking(booking_id: str):
    booking = await db.bookings.find_one({"id": booking_id}, {"_id": 0})
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return booking

@api_router.post("/reservations")
async def create_reservation(reservation: ReservationCreate):
    res_doc = {
        "id": str(uuid.uuid4()),
        "name": reservation.name,
        "email": reservation.email,
        "phone": reservation.phone,
        "date": reservation.date,
        "time": reservation.time,
        "guests": reservation.guests,
        "special_requests": reservation.special_requests,
        "status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.reservations.insert_one(res_doc)
    result = await db.reservations.find_one({"id": res_doc["id"]}, {"_id": 0})
    return result

@api_router.post("/events")
async def create_event_inquiry(event: EventInquiryCreate):
    event_doc = {
        "id": str(uuid.uuid4()),
        "name": event.name,
        "email": event.email,
        "phone": event.phone,
        "event_type": event.event_type,
        "preferred_date": event.preferred_date,
        "estimated_guests": event.estimated_guests,
        "message": event.message,
        "status": "new",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.event_inquiries.insert_one(event_doc)
    result = await db.event_inquiries.find_one({"id": event_doc["id"]}, {"_id": 0})
    return result

@api_router.post("/contact")
async def submit_contact(contact: ContactCreate):
    contact_doc = {
        "id": str(uuid.uuid4()),
        "name": contact.name,
        "email": contact.email,
        "phone": contact.phone,
        "message": contact.message,
        "status": "new",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.contacts.insert_one(contact_doc)
    result = await db.contacts.find_one({"id": contact_doc["id"]}, {"_id": 0})
    return result

@api_router.post("/newsletter")
async def subscribe_newsletter(newsletter: NewsletterCreate):
    existing = await db.newsletter.find_one({"email": newsletter.email})
    if existing:
        return {"message": "Already subscribed", "email": newsletter.email}
    doc = {
        "id": str(uuid.uuid4()),
        "email": newsletter.email,
        "subscribed_at": datetime.now(timezone.utc).isoformat()
    }
    await db.newsletter.insert_one(doc)
    return {"message": "Successfully subscribed", "email": newsletter.email}

@api_router.get("/testimonials")
async def get_testimonials(featured: bool = True):
    query = {"featured": True} if featured else {}
    testimonials = await db.testimonials.find(query, {"_id": 0}).to_list(20)
    return testimonials

@api_router.get("/menu")
async def get_menu(category: Optional[str] = None):
    query = {"available": True}
    if category:
        query["category"] = category
    items = await db.menu_items.find(query, {"_id": 0}).to_list(100)
    return items

@api_router.get("/razorpay-key")
async def get_razorpay_key():
    return {"key_id": RAZORPAY_KEY_ID, "enabled": bool(razorpay_client)}

@api_router.post("/payments/create-order")
async def create_payment_order(booking_id: str):
    if not razorpay_client:
        raise HTTPException(status_code=400, detail="Payment gateway not configured")
    booking = await db.bookings.find_one({"id": booking_id}, {"_id": 0})
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    order = razorpay_client.order.create({
        "amount": booking["total_amount"] * 100,
        "currency": "INR",
        "payment_capture": 1,
        "notes": {"booking_id": booking_id}
    })
    await db.bookings.update_one({"id": booking_id}, {"$set": {"razorpay_order_id": order["id"]}})
    return {"order_id": order["id"], "amount": order["amount"], "currency": order["currency"]}

@api_router.post("/payments/verify")
async def verify_payment(request: Request):
    if not razorpay_client:
        raise HTTPException(status_code=400, detail="Payment gateway not configured")
    data = await request.json()
    try:
        razorpay_client.utility.verify_payment_signature({
            'razorpay_order_id': data['razorpay_order_id'],
            'razorpay_payment_id': data['razorpay_payment_id'],
            'razorpay_signature': data['razorpay_signature']
        })
        await db.bookings.update_one(
            {"razorpay_order_id": data['razorpay_order_id']},
            {"$set": {"payment_status": "paid", "payment_id": data['razorpay_payment_id'], "status": "confirmed"}}
        )
        return {"status": "success", "message": "Payment verified successfully"}
    except Exception:
        raise HTTPException(status_code=400, detail="Payment verification failed")

# ============ ADMIN ROUTES ============

@api_router.post("/admin/login")
async def admin_login(creds: AdminLogin):
    admin = await db.admins.find_one({"email": creds.email}, {"_id": 0})
    if not admin or not verify_password(creds.password, admin["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token({"sub": admin["email"], "name": admin["name"]})
    return {"token": token, "name": admin["name"], "email": admin["email"]}

@api_router.get("/admin/dashboard")
async def admin_dashboard(admin=Depends(get_current_admin)):
    total_rooms = await db.rooms.count_documents({})
    total_bookings = await db.bookings.count_documents({})
    pending_bookings = await db.bookings.count_documents({"status": "pending"})
    confirmed_bookings = await db.bookings.count_documents({"status": "confirmed"})
    total_reservations = await db.reservations.count_documents({})
    total_events = await db.event_inquiries.count_documents({})
    total_contacts = await db.contacts.count_documents({"status": "new"})
    total_newsletter = await db.newsletter.count_documents({})

    recent_bookings = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(5)
    revenue_pipeline = [
        {"$match": {"payment_status": "paid"}},
        {"$group": {"_id": None, "total": {"$sum": "$total_amount"}}}
    ]
    revenue_result = await db.bookings.aggregate(revenue_pipeline).to_list(1)
    total_revenue = revenue_result[0]["total"] if revenue_result else 0

    return {
        "total_rooms": total_rooms,
        "total_bookings": total_bookings,
        "pending_bookings": pending_bookings,
        "confirmed_bookings": confirmed_bookings,
        "total_reservations": total_reservations,
        "total_events": total_events,
        "new_contacts": total_contacts,
        "total_newsletter": total_newsletter,
        "total_revenue": total_revenue,
        "recent_bookings": recent_bookings
    }

@api_router.get("/admin/rooms")
async def admin_get_rooms(admin=Depends(get_current_admin)):
    rooms = await db.rooms.find({}, {"_id": 0}).to_list(100)
    return rooms

@api_router.post("/admin/rooms")
async def admin_create_room(room: RoomCreate, admin=Depends(get_current_admin)):
    room_doc = room.model_dump()
    room_doc["id"] = str(uuid.uuid4())
    room_doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.rooms.insert_one(room_doc)
    result = await db.rooms.find_one({"id": room_doc["id"]}, {"_id": 0})
    return result

@api_router.put("/admin/rooms/{room_id}")
async def admin_update_room(room_id: str, room: RoomUpdate, admin=Depends(get_current_admin)):
    update_data = {k: v for k, v in room.model_dump().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")
    result = await db.rooms.update_one({"id": room_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Room not found")
    updated = await db.rooms.find_one({"id": room_id}, {"_id": 0})
    return updated

@api_router.delete("/admin/rooms/{room_id}")
async def admin_delete_room(room_id: str, admin=Depends(get_current_admin)):
    result = await db.rooms.delete_one({"id": room_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Room not found")
    return {"message": "Room deleted"}

@api_router.get("/admin/bookings")
async def admin_get_bookings(admin=Depends(get_current_admin)):
    bookings = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return bookings

@api_router.put("/admin/bookings/{booking_id}")
async def admin_update_booking(booking_id: str, request: Request, admin=Depends(get_current_admin)):
    data = await request.json()
    allowed = {"status", "payment_status"}
    update_data = {k: v for k, v in data.items() if k in allowed}
    if not update_data:
        raise HTTPException(status_code=400, detail="No valid fields to update")
    result = await db.bookings.update_one({"id": booking_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Booking not found")
    updated = await db.bookings.find_one({"id": booking_id}, {"_id": 0})
    return updated

@api_router.get("/admin/reservations")
async def admin_get_reservations(admin=Depends(get_current_admin)):
    reservations = await db.reservations.find({}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return reservations

@api_router.put("/admin/reservations/{reservation_id}")
async def admin_update_reservation(reservation_id: str, request: Request, admin=Depends(get_current_admin)):
    data = await request.json()
    allowed = {"status"}
    update_data = {k: v for k, v in data.items() if k in allowed}
    result = await db.reservations.update_one({"id": reservation_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Reservation not found")
    updated = await db.reservations.find_one({"id": reservation_id}, {"_id": 0})
    return updated

@api_router.get("/admin/events")
async def admin_get_events(admin=Depends(get_current_admin)):
    events = await db.event_inquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return events

@api_router.get("/admin/contacts")
async def admin_get_contacts(admin=Depends(get_current_admin)):
    contacts = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return contacts

@api_router.put("/admin/contacts/{contact_id}")
async def admin_update_contact(contact_id: str, request: Request, admin=Depends(get_current_admin)):
    data = await request.json()
    allowed = {"status"}
    update_data = {k: v for k, v in data.items() if k in allowed}
    result = await db.contacts.update_one({"id": contact_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    updated = await db.contacts.find_one({"id": contact_id}, {"_id": 0})
    return updated

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
