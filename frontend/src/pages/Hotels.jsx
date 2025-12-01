import { useState, useEffect } from 'react'
import { hotelsAPI } from '../services/api'
import { Building2, MapPin, Star, DollarSign, Search } from 'lucide-react'

const Hotels = () => {
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchParams, setSearchParams] = useState({
    city: '',
    country: '',
    min_rating: '',
    max_price: '',
  })

  const handleSearch = async () => {
    setLoading(true)
    try {
      const params = Object.fromEntries(
        Object.entries(searchParams).filter(([_, v]) => v !== '')
      )
      const response = await hotelsAPI.search(params)
      setHotels(response.data)
    } catch (error) {
      console.error('Failed to search hotels:', error)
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
        <Building2 className="h-8 w-8 mr-2" />
        Find Hotels
      </h1>

      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Search Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
            type="number"
            placeholder="Min Rating"
            min="0"
            max="5"
            step="0.1"
            value={searchParams.min_rating}
            onChange={(e) => setSearchParams({ ...searchParams, min_rating: e.target.value })}
            className="input-field"
          />
          <input
            type="number"
            placeholder="Max Price"
            min="0"
            value={searchParams.max_price}
            onChange={(e) => setSearchParams({ ...searchParams, max_price: e.target.value })}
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

      {loading && hotels.length === 0 ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : hotels.length === 0 ? (
        <div className="text-center py-12">
          <Building2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No hotels found. Try adjusting your search filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="card">
              <h3 className="text-xl font-semibold mb-2">{hotel.name}</h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600 text-sm">
                  <MapPin className="h-4 w-4 mr-2" />
                  {hotel.address}
                </div>
                {hotel.rating && (
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span className="text-sm font-medium">{hotel.rating.toFixed(1)}</span>
                  </div>
                )}
                {(hotel.price_range_min || hotel.price_range_max) && (
                  <div className="flex items-center text-gray-600 text-sm">
                    <DollarSign className="h-4 w-4 mr-2" />
                    {hotel.price_range_min && hotel.price_range_max
                      ? `$${hotel.price_range_min} - $${hotel.price_range_max}`
                      : hotel.price_range_min
                      ? `From $${hotel.price_range_min}`
                      : `Up to $${hotel.price_range_max}`}
                  </div>
                )}
              </div>
              {hotel.description && (
                <p className="text-sm text-gray-600 line-clamp-2">{hotel.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Hotels



