# Quick Start - Frontend

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Backend (in a separate terminal)
```bash
# Activate virtual environment
venv\Scripts\activate  # Windows
# or
source venv/bin/activate  # Linux/Mac

# Start backend
uvicorn app.main:app --reload
```

### 3. Start Frontend
```bash
cd frontend
npm run dev
```

## ✅ You're Ready!

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 🎯 What to Do Next

1. Open http://localhost:5173 in your browser
2. Click "Sign Up" to create an account
3. Start planning your first trip!

## 📝 Notes

- Make sure the backend is running before using the frontend
- The frontend automatically connects to the backend API
- All API calls are authenticated using JWT tokens

For detailed setup instructions, see `FRONTEND_SETUP.md`



