import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiCheckCircle, FiShoppingBag, FiX } from 'react-icons/fi'
import { useCart } from '../context/CartContext'

// "Added to cart" popup – appears whenever a product is added, hides itself after a few seconds
export default function CartToast() {
  const { justAdded, dismissAdded } = useCart()
  const { pathname } = useLocation()

  useEffect(() => {
    if (!justAdded) return
    const t = setTimeout(dismissAdded, 4000)
    return () => clearTimeout(t)
  }, [justAdded, dismissAdded])

  if (!justAdded || pathname === '/cart') return null

  return (
    <div
      key={justAdded.at}
      role="status"
      aria-live="polite"
      className="fixed inset-x-4 bottom-5 z-50 mx-auto max-w-sm animate-[fadeUp_.35s_ease] rounded-2xl border border-gold-200 bg-white p-4 shadow-2xl shadow-gold-900/20 sm:right-6 sm:left-auto sm:mx-0"
    >
      <div className="flex items-start gap-3">
        <img src={justAdded.image} alt="" className="h-14 w-14 shrink-0 rounded-xl border border-gold-100 object-cover" />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-green-700">
            <FiCheckCircle /> Added to cart successfully
          </p>
          <p className="mt-0.5 truncate text-sm text-ink/70">
            {justAdded.name}
            {justAdded.qty > 1 && <span className="text-ink/50"> × {justAdded.qty}</span>}
          </p>
        </div>
        <button onClick={dismissAdded} aria-label="Close" className="text-ink/40 hover:text-ink">
          <FiX />
        </button>
      </div>
      <div className="mt-3 flex gap-2">
        <Link to="/cart" onClick={dismissAdded} className="gold-btn flex-1 py-2 text-xs">
          <FiShoppingBag /> View Cart
        </Link>
        <button onClick={dismissAdded} className="flex-1 rounded-full border border-gold-400 py-2 text-xs whitespace-nowrap text-gold-700 uppercase hover:bg-gold-50">
          Continue Shopping
        </button>
      </div>
    </div>
  )
}
