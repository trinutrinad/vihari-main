import { useState, useEffect } from 'react'
import { budgetAPI, tripsAPI } from '../services/api'
import { Wallet, DollarSign, Plus, TrendingUp } from 'lucide-react'

const Budget = () => {
  const [trips, setTrips] = useState([])
  const [selectedTrip, setSelectedTrip] = useState(null)
  const [budget, setBudget] = useState(null)
  const [budgetItems, setBudgetItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [showEstimateForm, setShowEstimateForm] = useState(false)
  const [estimateData, setEstimateData] = useState({
    source: '',
    destination: '',
  })

  useEffect(() => {
    fetchTrips()
  }, [])

  useEffect(() => {
    if (selectedTrip) {
      fetchBudget()
      fetchBudgetItems()
    }
  }, [selectedTrip])

  const fetchTrips = async () => {
    try {
      const response = await tripsAPI.getAll()
      setTrips(response.data)
      if (response.data.length > 0 && !selectedTrip) {
        setSelectedTrip(response.data[0].id)
      }
    } catch (error) {
      console.error('Failed to fetch trips:', error)
    }
  }

  const fetchBudget = async () => {
    if (!selectedTrip) return
    try {
      const response = await budgetAPI.getByTripId(selectedTrip)
      setBudget(response.data)
    } catch (error) {
      console.error('Failed to fetch budget:', error)
    }
  }

  const fetchBudgetItems = async () => {
    if (!selectedTrip) return
    try {
      const response = await budgetAPI.getItems({ trip_id: selectedTrip })
      setBudgetItems(response.data)
    } catch (error) {
      console.error('Failed to fetch budget items:', error)
    }
  }

  const handleEstimate = async () => {
    if (!estimateData.source || !estimateData.destination) return
    setLoading(true)
    try {
      const response = await budgetAPI.estimate(estimateData)
      setBudget(response.data)
      setShowEstimateForm(false)
    } catch (error) {
      console.error('Failed to estimate budget:', error)
    } finally {
      setLoading(false)
    }
  }

  const categories = [
    'transport',
    'accommodation',
    'food',
    'attraction',
    'shopping',
    'miscellaneous',
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Wallet className="h-8 w-8 mr-2" />
          Budget Management
        </h1>
        <button
          onClick={() => setShowEstimateForm(!showEstimateForm)}
          className="btn-primary flex items-center space-x-2"
        >
          <TrendingUp className="h-5 w-5" />
          <span>Estimate Budget</span>
        </button>
      </div>

      {showEstimateForm && (
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4">Estimate Trip Budget</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Source Location"
              value={estimateData.source}
              onChange={(e) => setEstimateData({ ...estimateData, source: e.target.value })}
              className="input-field"
            />
            <input
              type="text"
              placeholder="Destination Location"
              value={estimateData.destination}
              onChange={(e) => setEstimateData({ ...estimateData, destination: e.target.value })}
              className="input-field"
            />
          </div>
          <button
            onClick={handleEstimate}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? 'Estimating...' : 'Get Estimate'}
          </button>
        </div>
      )}

      {trips.length > 0 && (
        <div className="card mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Trip
          </label>
          <select
            value={selectedTrip || ''}
            onChange={(e) => setSelectedTrip(parseInt(e.target.value))}
            className="input-field"
          >
            {trips.map((trip) => (
              <option key={trip.id} value={trip.id}>
                {trip.source_location} → {trip.destination_location}
              </option>
            ))}
          </select>
        </div>
      )}

      {budget && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {Object.entries(budget).map(([category, amount]) => (
            <div key={category} className="card">
              <div className="text-sm text-gray-600 mb-1 capitalize">{category.replace('_', ' ')}</div>
              <div className="text-2xl font-bold text-primary-600">
                ${typeof amount === 'number' ? amount.toFixed(2) : '0.00'}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Budget Items</h2>
        {budgetItems.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No budget items yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-4">Category</th>
                  <th className="text-left py-2 px-4">Item</th>
                  <th className="text-right py-2 px-4">Estimated</th>
                  <th className="text-right py-2 px-4">Actual</th>
                </tr>
              </thead>
              <tbody>
                {budgetItems.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="py-2 px-4 capitalize">{item.category}</td>
                    <td className="py-2 px-4">{item.item_name}</td>
                    <td className="py-2 px-4 text-right">
                      {item.estimated_cost ? `$${item.estimated_cost.toFixed(2)}` : '-'}
                    </td>
                    <td className="py-2 px-4 text-right">
                      {item.actual_cost ? `$${item.actual_cost.toFixed(2)}` : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Budget



