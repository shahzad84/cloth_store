import { Link } from 'react-router-dom'
import { ShoppingCart, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAppSelector, useAppDispatch } from '@hooks/index'
import { logout } from '@features/auth/authSlice'

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { isAuthenticated, user } = useAppSelector(state => state.auth)
  const { itemCount } = useAppSelector(state => state.cart)
  const dispatch = useAppDispatch()

  const handleLogout = () => {
    dispatch(logout())
    setIsOpen(false)
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary-600">
          Abaya Store
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <Link to="/" className="hover:text-primary-600 transition">
            Home
          </Link>
          <Link to="/products" className="hover:text-primary-600 transition">
            Products
          </Link>
          
          {isAuthenticated && user?.role === 'admin' && (
            <Link to="/admin" className="hover:text-primary-600 transition">
              Admin
            </Link>
          )}

          <Link to="/cart" className="relative flex items-center gap-2 hover:text-primary-600 transition">
            <ShoppingCart size={24} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user?.name}</span>
              <button
                onClick={handleLogout}
                className="btn-primary flex items-center gap-2"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="btn-outline">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 p-4 space-y-4">
          <Link
            to="/"
            className="block hover:text-primary-600"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/products"
            className="block hover:text-primary-600"
            onClick={() => setIsOpen(false)}
          >
            Products
          </Link>
          {isAuthenticated && user?.role === 'admin' && (
            <Link
              to="/admin"
              className="block hover:text-primary-600"
              onClick={() => setIsOpen(false)}
            >
              Admin
            </Link>
          )}
          <Link
            to="/cart"
            className="block hover:text-primary-600"
            onClick={() => setIsOpen(false)}
          >
            Cart ({itemCount})
          </Link>
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              <LogOut size={18} />
              Logout
            </button>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="flex-1 btn-outline text-center">
                Login
              </Link>
              <Link to="/register" className="flex-1 btn-primary text-center">
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}
