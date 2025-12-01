import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { tripsAPI, budgetAPI } from '../services/api'
import { MapPin, Calendar, DollarSign, ArrowLeft } from 'lucide-react'
import { format } from 'date-fns'

const TripDetails = () => {
  const { id } = useParams()
  const [trip, setTrip] = useState(null)
  const [budget, setBudget] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTrip()
    fetchBudget()
  }, [id])

  const fetchTrip = async () => {
    try {
      const response = await tripsAPI.getById(id)
      setTrip(response.data)
    } catch (error) {
      console.error('Failed to fetch trip:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchBudget = async () => {
    try {
      const response = await budgetAPI.getByTripId(id)
      setBudget(response.data)
    } catch (error) {
      console.error('Failed to fetch budget:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!trip) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-gray-600">Trip not found</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/dashboard"
        className="flex items-center text-primary-600 hover:text-primary-700 mb-6"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back to Dashboard
      </Link>

      <div className="card mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Trip Details</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center text-gray-600 mb-2">
              <MapPin className="h-5 w-5 mr-2" />
              <span className="font-medium">From:</span>
              <span className="ml-2">{trip.source_location}</span>
            </div>
            <div className="flex items-center text-gray-600 mb-2">
              <MapPin className="h-5 w-5 mr-2" />
              <span className="font-medium">To:</span>
              <span className="ml-2">{trip.destination_location}</span>
            </div>
          </div>

          <div>
            {trip.start_date && (
              <div className="flex items-center text-gray-600 mb-2">
                <Calendar className="h-5 w-5 mr-2" />
                <span className="font-medium">Start:</span>
                <span className="ml-2">{format(new Date(trip.start_date), 'MMM dd, yyyy')}</span>
              </div>
            )}
            {trip.end_date && (
              <div className="flex items-center text-gray-600 mb-2">
                <Calendar className="h-5 w-5 mr-2" />
                <span className="font-medium">End:</span>
                <span className="ml-2">{format(new Date(trip.end_date), 'MMM dd, yyyy')}</span>
              </div>
            )}
            {trip.budget_limit && (
              <div className="flex items-center text-gray-600 mb-2">
                <DollarSign className="h-5 w-5 mr-2" />
                <span className="font-medium">Budget:</span>
                <span className="ml-2">${trip.budget_limit.toLocaleString()}</span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
            trip.status === 'planning' ? 'bg-yellow-100 text-yellow-800' :
            trip.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
            trip.status === 'completed' ? 'bg-green-100 text-green-800' :
            'bg-red-100 text-red-800'
          }`}>
            {trip.status}
          </span>
        </div>
      </div>

      {budget && (
        <div className="card">
          <h2 className="text-2xl font-semibold mb-4">Budget Breakdown</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(budget).map(([category, amount]) => (
              <div key={category} className="bg-gray-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1 capitalize">{category.replace('_', ' ')}</div>
                <div className="text-xl font-bold text-primary-600">
                  ${typeof amount === 'number' ? amount.toFixed(2) : '0.00'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex space-x-4">
        <Link to="/hotels" className="btn-primary">
          Find Hotels
        </Link>
        <Link to="/restaurants" className="btn-primary">
          Find Restaurants
        </Link>
        <Link to="/attractions" className="btn-primary">
          Find Attractions
        </Link>
        <Link to="/budget" className="btn-primary">
          Manage Budget
        </Link>
      </div>
    </div>
  )
}

export default TripDetails



