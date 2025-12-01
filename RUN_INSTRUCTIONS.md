# How to Run the Project in Terminal

## Step-by-Step Instructions

### Step 1: Start the Backend Server

Open your first terminal/command prompt and run:

```bash
# Navigate to project directory (if not already there)
cd E:\python_projects\vihari-main

# Activate virtual environment
venv\Scripts\activate

# Run the backend server
uvicorn app.main:app --reload
```

You should see output like:
```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Keep this terminal open!** The backend is now running on http://localhost:8000

---

### Step 2: Start the Frontend Server

Open a **second terminal/command prompt** (keep the first one running) and run:

```bash
# Navigate to project directory
cd E:\python_projects\vihari-main

# Navigate to frontend folder
cd frontend

# Install dependencies (only needed the first time)
npm install

# Start the frontend development server
npm run dev
```

You should see output like:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**Keep this terminal open too!** The frontend is now running on http://localhost:5173

---

### Step 3: Open in Browser

Open your web browser and go to:
- **Frontend Application**: http://localhost:5173
- **Backend API Docs**: http://localhost:8000/docs

---

## Quick Reference Commands

### Backend (Terminal 1)
```bash
cd E:\python_projects\vihari-main
venv\Scripts\activate
uvicorn app.main:app --reload
```

### Frontend (Terminal 2)
```bash
cd E:\python_projects\vihari-main\frontend
npm install          # Only first time
npm run dev
```

---

## Troubleshooting

### If you get "command not found" errors:

**For Python/uvicorn:**
- Make sure virtual environment is activated
- If `venv\Scripts\activate` doesn't work, try: `python -m venv venv` then activate again

**For npm:**
- Make sure Node.js is installed: `node --version`
- If npm is not found, install Node.js from https://nodejs.org/

### If ports are already in use:

**Backend (port 8000):**
- Change port: `uvicorn app.main:app --reload --port 8001`
- Update frontend `.env` file: `VITE_API_URL=http://localhost:8001`

**Frontend (port 5173):**
- Vite will automatically try the next available port
- Check the terminal output for the actual port number

### If database errors:
- Make sure you've run migrations: `alembic upgrade head`
- Check that SQLite database file exists: `travel_app.db`

---

## Stopping the Servers

To stop either server, press `CTRL + C` in the respective terminal window.

---

## What You Should See

✅ **Backend Terminal:**
- Server running on http://127.0.0.1:8000
- "Application startup complete" message

✅ **Frontend Terminal:**
- Vite dev server running
- Local URL: http://localhost:5173/

✅ **Browser:**
- Beautiful Travel Companion app homepage
- Can register/login and use all features

---

## First Time Setup (If Not Done Already)

If this is your first time running the project:

1. **Backend setup:**
   ```bash
   cd E:\python_projects\vihari-main
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   alembic upgrade head
   ```

2. **Frontend setup:**
   ```bash
   cd E:\python_projects\vihari-main\frontend
   npm install
   ```

Then follow the steps above to run both servers.



