# 🏨 StayEase - Hotel Booking Management System

A full-stack hotel booking application built with **Spring Boot** (backend) and **React** (frontend).

---

## 📋 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Vite, Material UI, Axios  |
| Backend    | Spring Boot 3.2, Spring Security, JPA |
| Database   | MySQL 8                             |
| Auth       | JWT (JSON Web Tokens)               |

---

## 📁 Project Structure

```
hotelmanagement/
├── backend/                          # Spring Boot Application
│   ├── pom.xml
│   └── src/main/java/com/hotel/
│       ├── config/                   # Security & CORS config
│       ├── controller/               # REST API controllers
│       ├── dto/                      # Request/Response DTOs
│       ├── entity/                   # JPA entities
│       ├── exception/                # Custom exceptions & handler
│       ├── repository/               # Spring Data JPA repositories
│       ├── security/                 # JWT utilities & filters
│       └── service/                  # Business logic layer
├── frontend/                         # React Application
│   └── src/
│       ├── components/               # Reusable UI components
│       ├── context/                  # Auth context (React Context API)
│       ├── pages/                    # Page components
│       └── services/                 # Axios API services
├── schema.sql                        # Database schema (manual setup)
└── README.md
```

---

## 🚀 How to Run

### Prerequisites
- **Java 17+** (JDK)
- **Maven 3.8+**
- **Node.js 18+** & **npm**
- **MySQL 8** (running on port 3306)

### Step 1: Setup Database
```bash
# Login to MySQL and create the database
mysql -u root -p
CREATE DATABASE hotel_booking_db;
EXIT;
```
> Or simply start the backend — it will create the database automatically if `createDatabaseIfNotExist=true` is in the connection URL.

### Step 2: Configure Database Credentials
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=root     # Change to your MySQL password
```

### Step 3: Run Backend
```bash
cd backend
mvn spring-boot:run
```
Backend starts at: **http://localhost:8080**

### Step 4: Run Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend starts at: **http://localhost:5173**

---

## 🔑 API Endpoints

### Authentication
| Method | Endpoint             | Description       | Auth Required |
|--------|----------------------|-------------------|:---:|
| POST   | `/api/auth/register` | Register new user | ❌ |
| POST   | `/api/auth/login`    | Login user        | ❌ |

### Hotels
| Method | Endpoint                        | Description            | Auth Required |
|--------|--------------------------------|------------------------|:---:|
| GET    | `/api/hotels?page=0&size=10`   | List hotels (paginated)| ❌ |
| GET    | `/api/hotels/search?location=` | Search by location     | ❌ |
| GET    | `/api/hotels/{id}`             | Get hotel details      | ❌ |

### Rooms
| Method | Endpoint              | Description          | Auth Required |
|--------|-----------------------|----------------------|:---:|
| GET    | `/api/rooms/{hotelId}`| Get rooms by hotel   | ❌ |

### Bookings
| Method | Endpoint                      | Description        | Auth Required |
|--------|-------------------------------|--------------------|:---:|
| POST   | `/api/bookings`               | Create booking     | ✅ |
| GET    | `/api/bookings/user/{userId}` | Get user bookings  | ✅ |
| PUT    | `/api/bookings/{id}/cancel`   | Cancel booking     | ✅ |

---

## ✨ Features

- ✅ **JWT Authentication** - Secure user registration & login
- ✅ **Hotel Browsing** - Paginated hotel listing with search by location
- ✅ **Room Management** - View rooms per hotel with type and pricing
- ✅ **Smart Booking** - Date picker with real-time price calculation
- ✅ **Overlap Prevention** - Prevents double-booking for same room and dates
- ✅ **Booking Management** - View booking history and cancel bookings
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Dark Theme** - Premium dark UI with glassmorphism effects
- ✅ **Sample Data** - Pre-loaded with 8 hotels and 33 rooms

---

## 🎨 Frontend Pages

1. **Login Page** - Email/password authentication
2. **Register Page** - New user registration
3. **Home Page** - Hero section + hotel cards with search & pagination
4. **Hotel Details** - Hotel info + room listing with booking buttons
5. **Booking Page** - Date selection + price summary + confirmation
6. **My Bookings** - Booking history with cancel option

---

## 🗄️ Database Design

```
users (1) ──── (N) bookings (N) ──── (1) rooms (N) ──── (1) hotels
```

- One hotel has many rooms
- One user has many bookings
- One room has many bookings (no overlapping dates allowed)

---

## 📝 Sample Login

After starting the app, register a new user through the UI, or use the API:
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
