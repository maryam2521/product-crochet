import { useState, useMemo } from 'react'
import useFetch from '../hooks/useFetch.js'
import useDebounce from '../hooks/useDebounce.js'
import ProductCard from '../components/ProductCard.jsx'
import SearchFilter from '../components/SearchFilter.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function Home() {
  // products come from our own file: public/products.json
  const { data, loading, error } = useFetch('/products.json')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  // the filter uses the debounced value: it changes 500ms after typing stops
  const debouncedSearch = useDebounce(search, 500)

  const products = data ?? []

  // list of unique categories for the dropdown
  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))].sort(),
    [products]
  )

  // apply category + search filter
  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()
    return products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        p.title.toLowerCase().includes(q)
    )
  }, [products, debouncedSearch, category])

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  return (
    <>
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        categories={categories}
      />

      {filtered.length === 0 ? (
        <p className="text-center text-muted">No products found.</p>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {filtered.map((p) => (
            <div className="col" key={p.id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}
