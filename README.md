# ShopSphere: AI-Driven MERN E-Commerce Platform

ShopSphere is an industry-level, responsive full-stack MERN (MongoDB, Express, React, Node) application tailored to modern e-commerce standards.

## Tech Stack Overview

- **Frontend**: React (Vite), Redux Toolkit (Session and Cart state), Tailwind CSS, Lucide Icons, Axios.
- **Backend**: Node.js, Express.js (MVC design), MongoDB (Mongoose ODM).
- **Security**: JWT Authentication (HTTP headers), Bcrypt password hashing, Helmet security headers, CORS origin enforcement.
- **Integrations**: Razorpay checkout payments, Nodemailer SMTP messaging, Google Gemini LLM API (Catalog-grounded chatbot query assistant).

---

## Folder Structures

### Backend
```
backend/
├── src/
│   ├── config/       # MongoDB, Razorpay, Cloudinary configurations
│   ├── controllers/  # Auth, Product, Order and AI business logic
│   ├── middleware/   # JWT parsing, Admin guard, error controllers
│   ├── models/       # Mongoose schemas (Users, Products, Orders, Reviews, Coupons)
│   ├── routes/       # Auth, Product, Order and AI router mappings
│   ├── utils/        # Nodemailer, DB Seeder, Gemini AI assistants
│   └── app.js        # Root Express entry point
```

### Frontend
```
frontend/
├── src/
│   ├── components/   # Common layout widgets (Navbar, Footer, AIChatbot, timelines)
│   ├── pages/        # Login, Register, Home, Catalog, Checkout, Dashboards
│   └── redux/        # Store configurations and auth/cart slices
```

---

## Getting Started

### 1. Environment Configurations
Create a `.env` file in the `backend/` folder and specify the variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shopsphere
JWT_SECRET=supersecretjwtkey12345!
JWT_EXPIRE=30d
GEMINI_API_KEY=your_google_gemini_api_key
```

### 2. Install Dependencies
Run command installs:
```bash
# In backend/
npm install

# In frontend/
npm install
```

### 3. Seed Database
Load demo categories, products, and admin profiles instantly:
```bash
# In backend/
node src/utils/seeder.js
```
*Creates:*
- Admin account: `admin@shopsphere.com` / `adminpassword123`
- Customer account: `john@gmail.com` / `password123`
- Products: SphereBook Pro, SonicSphere Headphones, Classic Trenchcoat.

### 4. Running the Project
```bash
# Start backend server
cd backend
npm run dev

# Start frontend client
cd ../frontend
npm run dev
```

---

## AI Features & Personalization

1. **AI Chatbot Shopping Assistant**: Embedded floating widget at the bottom right. Grounded in the active catalog listing. Powered by Google Gemini to suggest products based on natural language inquiries.
2. **Browsing Logs Suggestion**: Recommends items dynamically matching user history category and price ranges under the products details page.
