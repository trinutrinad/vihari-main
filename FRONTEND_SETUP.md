# Frontend Setup Guide

This project now includes a complete React frontend! Follow these steps to get it running.

## Prerequisites

- Node.js 16+ and npm (or yarn/pnpm)
- Backend server running (see main README for backend setup)

## Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create a `.env` file:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` if your backend is running on a different port:
   ```env
   VITE_API_URL=http://localhost:8000
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

## Running Both Backend and Frontend

### Terminal 1 - Backend:
```bash
# Activate virtual environment
venv\Scripts\activate  # Windows
# or
source venv/bin/activate  # Linux/Mac

# Run backend
uvicorn app.main:app --reload
```

### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

## Features

The frontend includes:

- ✅ **Home Page** - Landing page with feature overview
- ✅ **Authentication** - Login and registration pages
- ✅ **Dashboard** - View all your trips
- ✅ **Trip Planning** - Create new trips with route planning
- ✅ **Trip Details** - View detailed trip information
- ✅ **Hotels** - Search and browse hotels
- ✅ **Restaurants** - Search restaurants by cuisine and location
- ✅ **Attractions** - Discover tourist attractions
- ✅ **Budget** - Track and estimate travel budgets

## Tech Stack

- **React 18** - Modern UI library
- **Vite** - Fast build tool
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icon library

## Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Navbar.jsx
│   │   └── PrivateRoute.jsx
│   ├── contexts/        # React contexts
│   │   └── AuthContext.jsx
│   ├── pages/          # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── TripPlan.jsx
│   │   ├── TripDetails.jsx
│   │   ├── Hotels.jsx
│   │   ├── Restaurants.jsx
│   │   ├── Attractions.jsx
│   │   └── Budget.jsx
│   ├── services/       # API service layer
│   │   └── api.js
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── index.html
├── package.json
└── vite.config.js
```

## Building for Production

To build the frontend for production:

```bash
cd frontend
npm run build
```

The built files will be in the `frontend/dist` directory. You can serve these files with any static file server or integrate them with your backend.

## Troubleshooting

### CORS Errors
Make sure the backend CORS settings include `http://localhost:5173`. This is already configured in `app/config.py`.

### API Connection Issues
- Verify the backend is running on `http://localhost:8000`
- Check the `VITE_API_URL` in your `.env` file
- Ensure the backend CORS settings allow requests from the frontend

### Port Already in Use
If port 5173 is already in use, Vite will automatically try the next available port. Check the terminal output for the actual port number.

## Next Steps

1. Start both backend and frontend servers
2. Visit `http://localhost:5173` in your browser
3. Register a new account or login
4. Start planning your trips!

For backend API documentation, visit `http://localhost:8000/docs`



