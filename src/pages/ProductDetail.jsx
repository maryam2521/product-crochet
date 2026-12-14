import { useParams, Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { useCart } from '../context/CartContext.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import ProductImage from '../components/ProductImage.jsx'

export default function ProductDetail() {
  const { id } = useParams() // reads :id from the URL /product/:id
  const { data, loading, error } = useFetch('/products.json')
  const { addToCart } = useCart()

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  // find the product whose id matches the id in the URL
  const product = data.find((p) => p.id === Number(id))
  if (!product) return <ErrorMessage message="Product not found" />

  return (
    <>
      <Link to="/" className="btn btn-link mb-3 px-0">&larr; Back to products</Link>
      <div className="row g-4">
        <div className="col-md-5 text-center">
          <ProductImage src={product.thumbnail} fallback={product.localImage} alt={product.title} className="img-fluid border rounded p-3" />
        </div>
        <div className="col-md-7">
          <span className="badge bg-secondary mb-2">{product.category}</span>
          <h2>{product.title}</h2>
          <p className="text-muted">Brand: {product.brand ?? 'N/A'} &middot; Rating: {product.rating} / 5</p>
          <p>{product.description}</p>
          <h3 className="mb-3">${product.price.toFixed(2)}</h3>
          <button className="btn btn-primary" onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </>
  )
}
