# Hirgal — Full-stack marketplace starter

A bilingual-ready (English/Somali) marketplace starter for Dadaab, Kenya.
The project contains a React/Vite frontend and an Express/MongoDB backend.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- MongoDB Atlas account
- Optional: Cloudinary account for production image uploads

## 1. Configure the backend
Open a terminal in `backend`:

```powershell
Copy-Item .env.example .env
npm install
```

Edit `backend/.env` and set:
- `MONGODB_URI`: copy the connection string from MongoDB Atlas and replace the username/password placeholders.
- `JWT_SECRET`: use a long random secret.
- `CLIENT_URL`: `http://localhost:5173`

Do not commit `.env` or share its contents.

## 2. Run the backend
In `backend`:

```powershell
npm run dev
```

The API runs at `http://localhost:5000`.
Health check: `http://localhost:5000/api/health`

## 3. Run the frontend
Open a second terminal in `frontend`:

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`.

## Demo notes
- Register a customer or seller using the website.
- Sellers can create product and service listings from their dashboard.
- Customers can place an order from a product detail page.
- Admin accounts must be provisioned securely by changing a user's role directly in the database after verifying the account. Public registration never accepts an admin role.
- The initial MVP records orders and booking requests; payments are arranged directly between buyer and seller. No payment gateway is connected.
- Image fields accept image URLs for this starter. Add a managed upload service (e.g. Cloudinary) before public production use.

## Important before launch
This is a development starter, not a production-audited marketplace. Before real users:
- Add email/phone verification, password reset, rate limiting, stronger validation and security review.
- Add private image uploads, moderation workflows, notifications and audit logging.
- Review privacy, safeguarding, consumer-protection and local legal requirements.
- Configure HTTPS, backups, monitoring and production secrets.
