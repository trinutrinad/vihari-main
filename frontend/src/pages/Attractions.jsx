import { useState, useEffect } from 'react'
import { attractionsAPI } from '../services/api'
import { Landmark, MapPin, DollarSign, Search } from 'lucide-react'

const Attractions = () => {
  const [attractions, setAttractions] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchParams, setSearchParams] = useState({
    city: '',
    country: '',
    category: '',
  })

  const handleSearch = async () => {
    setLoading(true)
    try {
      const params = Object.fromEntries(
        Object.entries(searchParams).filter(([_, v]) => v !== '')
      )
      const response = await attractionsAPI.search(params)
      setAttractions(response.data)
    } catch (error) {
      console.error('Failed to search attractions:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handleSearch()
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
        <Landmark className="h-8 w-8 mr-2" />
        Find Attractions
      </h1>

      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Search Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="City"
            value={searchParams.city}
            onChange={(e) => setSearchParams({ ...searchParams, city: e.target.value })}
            className="input-field"
          />
          <input
            type="text"
            placeholder="Country"
            value={searchParams.country}
            onChange={(e) => setSearchParams({ ...searchParams, country: e.target.value })}
            className="input-field"
          />
          <input
            type="text"
            placeholder="Category (landmark, museum, park, etc.)"
            value={searchParams.category}
            onChange={(e) => setSearchParams({ ...searchParams, category: e.target.value })}
            className="input-field"
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={loading}
          className="btn-primary mt-4 flex items-center space-x-2"
        >
          <Search className="h-5 w-5" />
          <span>{loading ? 'Searching...' : 'Search'}</span>
        </button>
      </div>

      {loading && attractions.length === 0 ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : attractions.length === 0 ? (
        <div className="text-center py-12">
          <Landmark className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No attractions found. Try adjusting your search filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.map((attraction) => (
            <div key={attraction.id} className="card">
              <h3 className="text-xl font-semibold mb-2">{attraction.name}</h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600 text-sm">
                  <MapPin className="h-4 w-4 mr-2" />
                  {attraction.address}
                </div>
                {attraction.category && (
                  <div className="text-sm text-gray-600">
                    Category: <span className="font-medium">{attraction.category}</span>
                  </div>
                )}
                {attraction.entry_fee !== null && (
                  <div className="flex items-center text-gray-600 text-sm">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Entry Fee: ${attraction.entry_fee}
                  </div>
                )}
                {attraction.rating && (
                  <div className="text-sm text-gray-600">
                    Rating: <span className="font-medium">{attraction.rating.toFixed(1)}</span>
                  </div>
                )}
              </div>
              {attraction.description && (
                <p className="text-sm text-gray-600 line-clamp-2">{attraction.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Attractions



