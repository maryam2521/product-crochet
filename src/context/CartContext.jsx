import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'product-explorer-cart'

// Reducer: all cart actions are handled here (ADD, REMOVE, UPDATE_QTY, CLEAR)
export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((item) => item.id === action.payload.id)
      if (existing) {
        // product already in cart -> increase quantity by 1
        return state.map((item) =>
          item.id === existing.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      // new product -> add it with quantity 1 (only the fields we need)
      const { id, title, price, thumbnail, localImage } = action.payload
      return [...state, { id, title, price, thumbnail, localImage, quantity: 1 }]
    }

    case 'REMOVE':
      return state.filter((item) => item.id !== action.payload)

    case 'UPDATE_QTY': {
      const { id, quantity } = action.payload
      if (quantity < 1) return state.filter((item) => item.id !== id)
      return state.map((item) => (item.id === id ? { ...item, quantity } : item))
    }

    case 'CLEAR':
      return []

    default:
      return state
  }
}

// Load the saved cart from localStorage (so it survives a page refresh)
function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  // third argument (loadCart) runs only once, for the initial state
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart)

  // every time the cart changes, save it in localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const value = {
    cart,
    totalItems,
    totalPrice,
    addToCart: (product) => dispatch({ type: 'ADD', payload: product }),
    removeFromCart: (id) => dispatch({ type: 'REMOVE', payload: id }),
    updateQuantity: (id, quantity) =>
      dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } }),
    clearCart: () => dispatch({ type: 'CLEAR' }),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// Small helper hook so components can write: const { cart } = useCart()
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
