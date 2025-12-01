import { useState, useEffect } from 'react'
import { restaurantsAPI } from '../services/api'
import { UtensilsCrossed, MapPin, Star, DollarSign, Search } from 'lucide-react'

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchParams, setSearchParams] = useState({
    city: '',
    country: '',
    cuisine_type: '',
    min_rating: '',
  })

  const handleSearch = async () => {
    setLoading(true)
    try {
      const params = Object.fromEntries(
        Object.entries(searchParams).filter(([_, v]) => v !== '')
      )
      const response = await restaurantsAPI.search(params)
      setRestaurants(response.data)
    } catch (error) {
      console.error('Failed to search restaurants:', error)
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
        <UtensilsCrossed className="h-8 w-8 mr-2" />
        Find Restaurants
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
            type="text"
            placeholder="Cuisine Type"
            value={searchParams.cuisine_type}
            onChange={(e) => setSearchParams({ ...searchParams, cuisine_type: e.target.value })}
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

      {loading && restaurants.length === 0 ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : restaurants.length === 0 ? (
        <div className="text-center py-12">
          <UtensilsCrossed className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No restaurants found. Try adjusting your search filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} className="card">
              <h3 className="text-xl font-semibold mb-2">{restaurant.name}</h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600 text-sm">
                  <MapPin className="h-4 w-4 mr-2" />
                  {restaurant.address}
                </div>
                {restaurant.cuisine_type && (
                  <div className="text-sm text-gray-600">
                    Cuisine: <span className="font-medium">{restaurant.cuisine_type}</span>
                  </div>
                )}
                {restaurant.rating && (
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span className="text-sm font-medium">{restaurant.rating.toFixed(1)}</span>
                  </div>
                )}
                {(restaurant.price_range_min || restaurant.price_range_max) && (
                  <div className="flex items-center text-gray-600 text-sm">
                    <DollarSign className="h-4 w-4 mr-2" />
                    {restaurant.price_range_min && restaurant.price_range_max
                      ? `$${restaurant.price_range_min} - $${restaurant.price_range_max}`
                      : restaurant.price_range_min
                      ? `From $${restaurant.price_range_min}`
                      : `Up to $${restaurant.price_range_max}`}
                  </div>
                )}
              </div>
              {restaurant.description && (
                <p className="text-sm text-gray-600 line-clamp-2">{restaurant.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Restaurants



