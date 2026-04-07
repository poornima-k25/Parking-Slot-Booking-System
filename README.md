# 🅿️ ParkEase — Parking Slot Booking System (Node.js + MongoDB)

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Edit `.env` (already created):
```
MONGO_URI=mongodb://localhost:27017/parking-system
JWT_SECRET=parkease_super_secret_2024
PORT=5000
RATE_PER_HOUR=50
```

### 3. Seed the database (optional — auto-seeds on first start)
```bash
npm run seed
```

### 4. Start the server
```bash
node server.js
```

### 5. Open in browser
```
http://localhost:5000/pages/login.html
```

---

## 🔑 Demo Credentials

| Role  | Username | Password  |
|-------|----------|-----------|
| Admin | admin    | admin123  |
| User  | user1    | user123   |

---

## 📁 Project Structure

```
parking-system-mongo/
├── server/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── seed.js            # Seed admin + slots
│   ├── controllers/
│   │   ├── authController.js  # register, login
│   │   ├── slotController.js  # CRUD slots
│   │   ├── bookingController.js # book, cancel, pay
│   │   └── userController.js  # list users
│   ├── middleware/
│   │   └── auth.js            # JWT protect + adminOnly
│   ├── models/
│   │   ├── User.js
│   │   ├── Slot.js
│   │   └── Booking.js
│   └── routes/
│       ├── authRoutes.js
│       ├── slotRoutes.js
│       ├── bookingRoutes.js
│       ├── adminRoutes.js
│       └── userRoutes.js
├── public/
│   ├── css/style.css
│   ├── js/app.js
│   └── pages/
│       ├── login.html
│       ├── register.html
│       ├── dashboard.html
│       ├── slots.html
│       ├── bookings.html
│       └── admin.html
├── server.js
├── package.json
└── .env
```

---

## 🔌 API Endpoints

| Method | Endpoint              | Auth     | Description           |
|--------|-----------------------|----------|-----------------------|
| POST   | /auth/register        | Public   | Register user         |
| POST   | /auth/login           | Public   | Login                 |
| GET    | /auth/me              | User     | Get current user      |
| GET    | /slots                | User     | List/filter slots     |
| GET    | /slots/:id            | User     | Get single slot       |
| POST   | /admin/slots          | Admin    | Create slot           |
| PUT    | /admin/slots/:id      | Admin    | Update slot           |
| DELETE | /admin/slots/:id      | Admin    | Delete slot           |
| POST   | /bookings             | User     | Create booking        |
| GET    | /bookings             | User     | Get bookings          |
| DELETE | /bookings/:id         | User     | Cancel booking        |
| PATCH  | /bookings/:id/pay     | User     | Pay booking           |
| GET    | /users                | Admin    | List all users        |
| GET    | /users/:id/bookings   | User     | User's bookings       |
