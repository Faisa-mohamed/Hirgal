# Hirgal – Somali Cultural Marketplace

**Connecting Somali Culture, Creativity, and Commerce.**

Hirgal is a digital marketplace designed to connect Somali artisans, entrepreneurs, service providers, and customers through one accessible online platform.

The platform aims to make it easier for people to discover, showcase, buy, and sell culturally inspired products and services while supporting local businesses and preserving Somali cultural identity.

## About the Project

Many talented Somali artisans, small business owners, and service providers rely on informal networks and social media to reach customers. This can make it difficult to showcase their work, build trust, and grow their businesses.

Hirgal aims to bridge this gap by providing a centralized digital marketplace where sellers can showcase their products and services and customers can discover opportunities in one place.

The project is currently being developed as a Minimum Viable Product (MVP), with a focus on establishing the core marketplace experience.

## Key Features

The MVP is being developed around the following capabilities:

- **User Authentication:** Registration and login for platform users.
- **Marketplace:** Browse and discover available products and services.
- **Product Listings:** Sellers can create and manage product listings.
- **Service Listings:** Service providers can showcase their skills and offerings.
- **Image Uploads:** Cloudinary integration for product and listing images.
- **Orders:** Support for customer orders.
- **Bookings:** Support for service booking workflows.
- **Admin Management:** Administrative functionality for managing platform activities.
- **Search and Filtering:** Help users discover relevant marketplace listings.

*Some features are still being tested and refined as development progresses.*

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- Axios
- React Router
- i18next

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Multer
- Cloudinary

### Deployment
- GitHub – Source code management
- Render – Backend hosting
- Vercel – Frontend hosting
- MongoDB Atlas – Database hosting
- Cloudinary – Image storage

## Project Structure

```text
Hirgal/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── services/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── services/
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── i18n.js
│       ├── main.jsx
│       └── styles.css
│
├── .gitignore
└── README.md
```

## Getting Started

Follow these instructions to run Hirgal locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- A MongoDB Atlas account
- A Cloudinary account

### 1. Clone the Repository

```bash
git clone https://github.com/Faisa-mohamed/Hirgal.git
cd Hirgal
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Environment Variables

Never commit `.env` files, API keys, database credentials, or JWT secrets to GitHub.

For production deployment, configure environment variables through the hosting platforms.

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB database connection |
| `JWT_SECRET` | Authentication token signing |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account |
| `CLOUDINARY_API_KEY` | Cloudinary API access |
| `CLOUDINARY_API_SECRET` | Cloudinary authentication |
| `CLIENT_URL` | Deployed frontend origin |
| `PORT` | Backend server port |
| `VITE_API_URL` | Frontend API base URL |

## Deployment

Hirgal uses separate hosting services for the frontend and backend.

**Backend – Render**

- Repository: `Faisa-mohamed/Hirgal`
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`

**Frontend – Vercel**

- Repository: `Faisa-mohamed/Hirgal`
- Root directory: `frontend`
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

Configure `VITE_API_URL` in Vercel using the deployed Render API URL followed by `/api`.

Configure `CLIENT_URL` in Render using the deployed Vercel frontend URL.

## Project Vision

Hirgal is more than an online marketplace. It is an effort to create digital opportunities for Somali communities by bringing culture, entrepreneurship, and technology together.

Through Hirgal, we envision a platform where local creativity can reach wider markets, small businesses can grow their digital presence, and cultural products and services can be discovered beyond geographical boundaries.

## Current Development Status

Hirgal is an MVP under active development.

The initial source code has been published on GitHub, and the backend has been deployed. Frontend integration, feature testing, and improvements are ongoing.

## Repository

**GitHub:** https://github.com/Faisa-mohamed/Hirgal

**Live URL**   https://hirgal-gules.vercel.app/
---

**Hirgal – Connecting Culture. Empowering Communities. Creating Opportunities.**
