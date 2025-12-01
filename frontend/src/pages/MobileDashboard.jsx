import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { 
  Bell, MapPin, Train, Bus, Plane, Wallet, 
  Route, Building2, UtensilsCrossed, User, 
  Landmark, CreditCard, DollarSign, Menu,
  Home, Ticket, UserCircle
} from 'lucide-react'
import { routesAPI, budgetAPI, tripsAPI } from '../services/api'

const MobileDashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('plan')
  const [source, setSource] = useState('')
  const [destination, setDestination] = useState('')
  const [showResults, setShowResults] = useState(false)
  const [budgetResult, setBudgetResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handlePlanSubmit = async () => {
    if (!source || !destination) return
    setLoading(true)
    try {
      // Create trip and get route info
      const tripData = {
        source_location: source,
        destination_location: destination,
      }
      await tripsAPI.create(tripData)
      setShowResults(true)
    } catch (error) {
      console.error('Failed to plan journey:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBudgetCalculate = async () => {
    if (!source || !destination) return
    setLoading(true)
    try {
      const response = await budgetAPI.estimate({
        source,
        destination,
      })
      setBudgetResult(response.data)
    } catch (error) {
      console.error('Failed to calculate budget:', error)
    } finally {
      setLoading(false)
    }
  }

  const moreOfferings = [
    { icon: Route, label: 'Local Roads', color: 'bg-pink-100', iconColor: 'text-pink-600' },
    { icon: Building2, label: 'Nearby Hotels', color: 'bg-green-100', iconColor: 'text-green-600' },
    { icon: UtensilsCrossed, label: 'Nearby Restaurants', color: 'bg-blue-100', iconColor: 'text-blue-600' },
    { icon: User, label: 'Find a Guide', color: 'bg-yellow-100', iconColor: 'text-yellow-600' },
    { icon: Landmark, label: 'Famous Sightseeing', color: 'bg-purple-100', iconColor: 'text-purple-600' },
    { icon: CreditCard, label: 'Nearby ATMs', color: 'bg-gray-100', iconColor: 'text-gray-600' },
    { icon: DollarSign, label: 'Currency Converter', color: 'bg-pink-100', iconColor: 'text-pink-600' },
  ]

  const popularDestinations = [
    { name: 'Goa', image: 'bg-gradient-to-br from-blue-400 to-blue-600' },
    { name: 'Jaipur', image: 'bg-gradient-to-br from-orange-400 to-orange-600' },
    { name: 'Varanasi', image: 'bg-gradient-to-br from-yellow-400 to-yellow-600' },
    { name: 'Leh', image: 'bg-gradient-to-br from-cyan-400 to-cyan-600' },
    { name: 'Rishikesh', image: 'bg-gradient-to-br from-green-400 to-green-600' },
    { name: 'Kochi', image: 'bg-gradient-to-br from-purple-400 to-purple-600' },
  ]

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center">
            <span className="text-white text-sm font-bold">V</span>
          </div>
          <h1 className="text-lg font-semibold text-primary-600">Vihari</h1>
        </div>
        <Bell className="h-6 w-6 text-gray-700" />
      </div>

      {/* Journey Planner Section */}
      <div className="px-4 py-4">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Journey Planner</h2>
        
        {/* Tab Control */}
        <div className="flex space-x-2 mb-4 bg-gray-100 p-1 rounded-full">
          <button
            onClick={() => {
              setActiveTab('plan')
              setShowResults(false)
              setBudgetResult(null)
            }}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeTab === 'plan'
                ? 'bg-primary-600 text-white'
                : 'bg-transparent text-gray-600'
            }`}
          >
            Plan your journey
          </button>
          <button
            onClick={() => {
              setActiveTab('budget')
              setShowResults(false)
              setBudgetResult(null)
            }}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeTab === 'budget'
                ? 'bg-primary-600 text-white'
                : 'bg-transparent text-gray-600'
            }`}
          >
            Budget estimator
          </button>
          <button
            onClick={() => {
              setActiveTab('bookings')
              setShowResults(false)
              setBudgetResult(null)
            }}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeTab === 'bookings'
                ? 'bg-primary-600 text-white'
                : 'bg-transparent text-gray-600'
            }`}
          >
            Bookings
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-4">
          {/* Plan Your Journey Tab */}
          {activeTab === 'plan' && (
            <div className="space-y-4">
              {!showResults ? (
                <>
                  <div className="space-y-3">
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Enter source city or station"
                        value={source}
                        onChange={(e) => setSource(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Enter destination"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <button
                    onClick={handlePlanSubmit}
                    disabled={loading || !source || !destination}
                    className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Processing...' : 'Submit'}
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Train className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Train</p>
                        <p className="text-sm text-gray-600">Fastest train: 5h 20m</p>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate('/hotels')}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium"
                    >
                      View options
                    </button>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Bus className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Bus</p>
                        <p className="text-sm text-gray-600">Multiple options available</p>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate('/hotels')}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium"
                    >
                      View options
                    </button>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Plane className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Flight</p>
                        <p className="text-sm text-gray-600">Quick flights available</p>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate('/hotels')}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium"
                    >
                      View options
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Budget Estimator Tab */}
          {activeTab === 'budget' && (
            <div className="space-y-4">
              {!budgetResult ? (
                <>
                  <div className="space-y-3">
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Enter source city or station"
                        value={source}
                        onChange={(e) => setSource(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Enter destination"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <button
                    onClick={handleBudgetCalculate}
                    disabled={loading || !source || !destination}
                    className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Calculating...' : 'Calculate'}
                  </button>
                </>
              ) : (
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <div className="text-center">
                      <p className="text-xs text-gray-600 mb-1">Low</p>
                      <p className="text-lg font-bold text-gray-900">₹2,500</p>
                      <p className="text-xs text-gray-500 mt-1">bus + hostel</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-600 mb-1">Medium</p>
                      <p className="text-lg font-bold text-gray-900">₹6,200</p>
                      <p className="text-xs text-gray-500 mt-1">train AC + 3★ hotel</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-600 mb-1">Premium</p>
                      <p className="text-lg font-bold text-gray-900">₹18,000</p>
                      <p className="text-xs text-gray-500 mt-1">flight + 5★ hotel</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 text-center mt-2">
                    Estimates include transport + 1-night stay.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <div className="space-y-3">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <Bus className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-gray-900">Bus</span>
                  </div>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="text-sm text-primary-600 font-medium"
                  >
                    See bookings
                  </button>
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <Train className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Train</span>
                  </div>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="text-sm text-primary-600 font-medium"
                  >
                    See bookings
                  </button>
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <Plane className="h-5 w-5 text-purple-600" />
                    <span className="font-medium text-gray-900">Flight</span>
                  </div>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="text-sm text-primary-600 font-medium"
                  >
                    See bookings
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* More Offerings Section */}
      <div className="px-4 py-4">
        <h2 className="text-lg font-bold text-gray-900 mb-4">More Offerings</h2>
        <div className="grid grid-cols-4 gap-3">
          {moreOfferings.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                key={index}
                onClick={() => {
                  if (item.label === 'Nearby Hotels') navigate('/hotels')
                  else if (item.label === 'Nearby Restaurants') navigate('/restaurants')
                  else if (item.label === 'Famous Sightseeing') navigate('/attractions')
                  else if (item.label === 'Currency Converter') navigate('/budget')
                }}
                className="flex flex-col items-center space-y-2"
              >
                <div className={`w-14 h-14 ${item.color} rounded-xl flex items-center justify-center`}>
                  <Icon className={`h-7 w-7 ${item.iconColor}`} />
                </div>
                <span className="text-xs text-gray-700 text-center leading-tight">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Popular Destinations Section */}
      <div className="px-4 py-4">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Popular Destinations</h2>
        <div className="flex space-x-3 overflow-x-auto pb-2">
          {popularDestinations.map((dest, index) => (
            <button
              key={index}
              onClick={() => {
                setSource('')
                setDestination(dest.name)
                setActiveTab('plan')
              }}
              className="flex-shrink-0 relative w-32 h-40 rounded-xl overflow-hidden"
            >
              <div className={`w-full h-full ${dest.image} flex items-end`}>
                <div className="w-full bg-black bg-opacity-40 text-white p-3">
                  <p className="font-semibold text-sm">{dest.name}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-primary-600 text-white">
        <div className="flex justify-around items-center py-2">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex flex-col items-center space-y-1 py-2 px-4"
          >
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex flex-col items-center space-y-1 py-2 px-4"
          >
            <Ticket className="h-5 w-5" />
            <span className="text-xs">My Bookings</span>
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex flex-col items-center space-y-1 py-2 px-4"
          >
            <UserCircle className="h-5 w-5" />
            <span className="text-xs">You</span>
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex flex-col items-center space-y-1 py-2 px-4"
          >
            <Menu className="h-5 w-5" />
            <span className="text-xs">Menu</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default MobileDashboard



