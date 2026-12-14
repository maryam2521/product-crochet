import { useCart } from '../context/CartContext.jsx'
import ProductImage from './ProductImage.jsx'

// One row of the cart table
export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <tr className="align-middle">
      <td>
        <ProductImage src={item.thumbnail} fallback={item.localImage} alt={item.title} width="60" height="60" className="rounded" style={{ objectFit: 'cover' }} />
      </td>
      <td>{item.title}</td>
      <td>${item.price.toFixed(2)}</td>
      <td>
        <div className="btn-group btn-group-sm">
          <button className="btn btn-outline-secondary" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
          <span className="btn btn-light disabled">{item.quantity}</span>
          <button className="btn btn-outline-secondary" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
        </div>
      </td>
      <td>${(item.price * item.quantity).toFixed(2)}</td>
      <td>
        <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
      </td>
    </tr>
  )
}
