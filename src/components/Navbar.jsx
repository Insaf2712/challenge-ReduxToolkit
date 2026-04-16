import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../redux/cartSlice';
import { FaShoppingCart, FaBars, FaTimes, FaSearch } from 'react-icons/fa';
import { useState } from 'react';

const Navbar = () => {
  const cartCount = useSelector(selectCartCount);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md text-gray-800 p-4 shadow-sm sticky top-0 z-50 border-b border-gray-100 transition-all">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-indigo-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-200">
            <FaShoppingCart className="text-white" size={20} />
          </div>
          <span className="text-2xl font-black tracking-tighter text-gray-900">FAKE<span className="text-indigo-600 italic">STORE</span></span>
        </Link>

        <div className="hidden md:flex gap-10 items-center">
          <Link to="/" className={`transition-all font-bold text-sm uppercase tracking-widest ${isActive('/') ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}>Products</Link>
          <Link to="/checkout" className={`transition-all font-bold text-sm uppercase tracking-widest ${isActive('/checkout') ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}>Checkout</Link>
          
          <div className="h-6 w-px bg-gray-200"></div>

          <Link to="/cart" className="relative group p-2 rounded-full hover:bg-gray-50 transition-colors">
            <FaShoppingCart size={22} className={`${cartCount > 0 ? 'text-indigo-600' : 'text-gray-400'} group-hover:scale-110 transition-transform`} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-white shadow-lg shadow-indigo-200">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        <div className="flex md:hidden items-center gap-4">
          <Link to="/cart" className="relative p-2">
            <FaShoppingCart size={22} className={cartCount > 0 ? 'text-indigo-600' : 'text-gray-400'} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </Link>
          <button onClick={toggleMenu} className="focus:outline-none p-2 rounded-xl bg-gray-50 text-gray-600">
            {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 py-8 px-6 animate-in fade-in slide-in-from-top duration-500">
          <div className="flex flex-col gap-6 text-center">
            <Link to="/" onClick={toggleMenu} className={`text-xl font-black uppercase tracking-widest py-3 rounded-2xl transition-all ${isActive('/') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-900 hover:bg-gray-50'}`}>All Products</Link>
            <Link to="/cart" onClick={toggleMenu} className={`text-xl font-black uppercase tracking-widest py-3 rounded-2xl transition-all ${isActive('/cart') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-900 hover:bg-gray-50'}`}>Shopping Cart</Link>
            <Link to="/checkout" onClick={toggleMenu} className={`text-xl font-black uppercase tracking-widest py-3 rounded-2xl transition-all ${isActive('/checkout') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-900 hover:bg-gray-50'}`}>Checkout</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
