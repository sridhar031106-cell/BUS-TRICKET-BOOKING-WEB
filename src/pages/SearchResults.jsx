import { useEffect, useState } from 'react'
import BusCard from '../components/BusCard'
import Loader from '../components/Loader'
import '../styles/searchresults.css'

function SearchResults({ searchParams, searchResults, onSelectBus }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [searchResults])

  return (
    <div className="page-search">
      <section className="search-header">
        <div>
          <p className="search-eyebrow">Search Results</p>
          <h2>{searchResults.length ? 'Choose your bus' : 'No buses found'}</h2>
          <p>{searchResults.length ? `Routes from ${searchParams.from} to ${searchParams.to} on ${searchParams.date}` : 'Try adjusting your route or date.'}</p>
        </div>
      </section>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="search-grid">
          {searchResults.length ? (
            searchResults.map((bus) => <BusCard key={bus.id} bus={bus} onSelectBus={onSelectBus} />)
          ) : (
            <div className="search-empty">
              <p>We couldn’t find any buses matching your search.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default SearchResults
