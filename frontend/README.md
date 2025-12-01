# Travel Companion Frontend

A modern React frontend for the Travel Companion application.

## Features

- 🎨 Modern UI with Tailwind CSS
- 🔐 User authentication (Login/Register)
- 🗺️ Trip planning and management
- 🏨 Hotel search and discovery
- 🍽️ Restaurant search
- 🎯 Tourist attractions search
- 💰 Budget tracking and estimation
- 📱 Responsive design

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **date-fns** - Date formatting

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional):
```env
VITE_API_URL=http://localhost:8000
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable components
│   ├── contexts/        # React contexts (Auth)
│   ├── pages/          # Page components
│   ├── services/       # API service layer
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── public/             # Static assets
├── index.html
└── package.json
```

## Backend Connection

Make sure the backend is running on `http://localhost:8000` (or update `VITE_API_URL` in `.env`).

The frontend uses proxy configuration in `vite.config.js` to forward `/api` requests to the backend.



