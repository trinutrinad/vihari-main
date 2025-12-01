import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { tripsAPI, routesAPI } from '../services/api'
import { MapPin, Calendar, DollarSign, Route } from 'lucide-react'

const TripPlan = () => {
  const [formData, setFormData] = useState({
    source_location: '',
    destination_location: '',
    start_date: '',
    end_date: '',
    budget_limit: '',
  })
  const [routeInfo, setRouteInfo] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handlePlanRoute = async () => {
    if (!formData.source_location || !formData.destination_location) {
      setError('Please enter both source and destination')
      return
    }

    try {
      setLoading(true)
      setError('')
      const response = await routesAPI.plan({
        source: formData.source_location,
        destination: formData.destination_location,
      })
      setRouteInfo(response.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to plan route')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const tripData = {
        ...formData,
        budget_limit: formData.budget_limit ? parseFloat(formData.budget_limit) : null,
      }
      const response = await tripsAPI.create(tripData)
      navigate(`/trip/${response.data.id}`)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create trip')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Plan Your Trip</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-semibold mb-6">Trip Details</h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <MapPin className="inline h-4 w-4 mr-1" />
                Source Location
              </label>
              <input
                type="text"
                name="source_location"
                value={formData.source_location}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter source location"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <MapPin className="inline h-4 w-4 mr-1" />
                Destination Location
              </label>
              <input
                type="text"
                name="destination_location"
                value={formData.destination_location}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter destination location"
                required
              />
            </div>

            <button
              type="button"
              onClick={handlePlanRoute}
              disabled={loading || !formData.source_location || !formData.destination_location}
              className="w-full btn-secondary flex items-center justify-center space-x-2"
            >
              <Route className="h-5 w-5" />
              <span>Plan Route</span>
            </button>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Calendar className="inline h-4 w-4 mr-1" />
                  Start Date
                </label>
                <input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Calendar className="inline h-4 w-4 mr-1" />
                  End Date
                </label>
                <input
                  type="date"
                  name="end_date"
                  value={formData.end_date}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <DollarSign className="inline h-4 w-4 mr-1" />
                Budget Limit (Optional)
              </label>
              <input
                type="number"
                name="budget_limit"
                value={formData.budget_limit}
                onChange={handleChange}
                className="input-field"
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary"
            >
              {loading ? 'Creating Trip...' : 'Create Trip'}
            </button>
          </form>
        </div>

        <div>
          {routeInfo && (
            <div className="card">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Route className="h-5 w-5 mr-2" />
                Route Information
              </h2>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-600">Distance:</span>
                  <p className="text-lg font-semibold">{routeInfo.distance || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Duration:</span>
                  <p className="text-lg font-semibold">{routeInfo.duration || 'N/A'}</p>
                </div>
                {routeInfo.instructions && (
                  <div>
                    <span className="text-sm text-gray-600">Instructions:</span>
                    <p className="text-sm text-gray-700 mt-1">{routeInfo.instructions}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TripPlan



