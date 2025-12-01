import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import MobileDashboard from './pages/MobileDashboard'
import TripPlan from './pages/TripPlan'
import Hotels from './pages/Hotels'
import Restaurants from './pages/Restaurants'
import Attractions from './pages/Attractions'
import Budget from './pages/Budget'
import TripDetails from './pages/TripDetails'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Mobile Dashboard - no navbar */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <MobileDashboard />
                </PrivateRoute>
              }
            />
            {/* All other routes with navbar */}
            <Route
              path="/*"
              element={
                <>
                  <Navbar />
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route
                      path="/dashboard/desktop"
                      element={
                        <PrivateRoute>
                          <Dashboard />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/trip/plan"
                      element={
                        <PrivateRoute>
                          <TripPlan />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/trip/:id"
                      element={
                        <PrivateRoute>
                          <TripDetails />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/hotels"
                      element={
                        <PrivateRoute>
                          <Hotels />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/restaurants"
                      element={
                        <PrivateRoute>
                          <Restaurants />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/attractions"
                      element={
                        <PrivateRoute>
                          <Attractions />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/budget"
                      element={
                        <PrivateRoute>
                          <Budget />
                        </PrivateRoute>
                      }
                    />
                  </Routes>
                </>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
