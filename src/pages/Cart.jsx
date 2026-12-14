import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import CartItem from '../components/CartItem.jsx'

export default function Cart() {
  const { cart, totalItems, totalPrice, clearCart } = useCart()

  // empty cart message
  if (cart.length === 0) {
    return (
      <div className="text-center py-5">
        <h4>Your cart is empty</h4>
        <Link to="/" className="btn btn-primary mt-3">Browse products</Link>
      </div>
    )
  }

  return (
    <>
      <h3 className="mb-3">Shopping Cart</h3>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr><th></th><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr>
          </thead>
          <tbody>
            {cart.map((item) => <CartItem key={item.id} item={item} />)}
          </tbody>
        </table>
      </div>
      <div className="d-flex justify-content-between align-items-center">
        <button className="btn btn-outline-danger" onClick={clearCart}>Clear cart</button>
        <h5>Total ({totalItems} items): ${totalPrice.toFixed(2)}</h5>
      </div>
    </>
  )
}
