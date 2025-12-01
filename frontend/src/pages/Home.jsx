import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { MapPin, Plane, Building2, UtensilsCrossed, Landmark, Wallet, ArrowRight } from 'lucide-react'

const Home = () => {
  const { user } = useAuth()

  const features = [
    {
      icon: <Plane className="h-8 w-8" />,
      title: 'Plan Your Trip',
      description: 'Create detailed trip plans with source and destination',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Find Hotels',
      description: 'Discover the best hotels near your destination',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: <UtensilsCrossed className="h-8 w-8" />,
      title: 'Restaurants',
      description: 'Explore restaurants by cuisine and location',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      icon: <Landmark className="h-8 w-8" />,
      title: 'Attractions',
      description: 'Discover tourist attractions and sightseeing spots',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      icon: <Wallet className="h-8 w-8" />,
      title: 'Budget Tracking',
      description: 'Estimate and track your travel expenses',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: 'Route Planning',
      description: 'Get optimized routes with distance and time estimates',
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">
              Your Ultimate Travel Companion
            </h1>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Plan your trips, discover places, and manage your travel budget all in one place
            </p>
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                <span>Go to Dashboard</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            ) : (
              <div className="flex justify-center space-x-4">
                <Link
                  to="/register"
                  className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="bg-primary-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-400 transition-colors"
                >
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Everything You Need for Your Journey</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card hover:scale-105 transition-transform"
            >
              <div className={`${feature.bgColor} ${feature.color} w-16 h-16 rounded-lg flex items-center justify-center mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home



