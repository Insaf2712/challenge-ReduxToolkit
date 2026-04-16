import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCart, selectCartTotal, removeFromCart, updateQuantity } from '../redux/cartSlice';
import { FaTrash, FaMinus, FaPlus, FaShoppingBag, FaArrowLeft } from 'react-icons/fa';

const CartPage = () => {
  const cart = useSelector(selectCart);
  const cartTotal = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  if (cart.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 bg-gray-50 px-4">
      <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-gray-200/50 flex flex-col items-center">
        <div className="bg-indigo-50 p-8 rounded-full mb-6">
          <FaShoppingBag size={60} className="text-indigo-600" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 text-center max-w-xs font-medium">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className="bg-indigo-600 text-white px-10 py-4 rounded-2xl hover:bg-indigo-700 transition-all font-black shadow-xl shadow-indigo-100 active:scale-95 flex items-center gap-2">
          <FaArrowLeft size={14} /> Start Shopping
        </Link>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-indigo-600 font-black uppercase tracking-widest text-sm">Review Items</span>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 mt-2 tracking-tight">Shopping Cart</h1>
          </div>
          <p className="text-gray-500 font-bold bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100">
            {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3 space-y-8">
            {cart.map((item) => (
              <div key={item.id} className="bg-white rounded-[2.5rem] shadow-sm p-6 md:p-8 flex flex-col sm:flex-row items-center gap-8 border border-gray-100 hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-transparent group-hover:bg-indigo-600 transition-colors"></div>
                
                <div className="w-32 h-32 md:w-40 md:h-40 bg-gray-50 rounded-3xl p-4 border border-gray-100 group-hover:scale-105 transition-transform duration-500 flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                </div>

                <div className="flex-grow text-center sm:text-left">
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 mb-2 block">Premium Quality</span>
                      <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">{item.title}</h3>
                      <p className="text-gray-400 font-bold mb-6">${item.price.toFixed(2)} per unit</p>
                    </div>

                    <div className="flex items-center justify-center sm:justify-start gap-6">
                      <div className="flex items-center bg-gray-50 rounded-2xl p-1 border border-gray-100">
                        <button 
                          onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                          className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all"
                        >
                          <FaMinus size={12} />
                        </button>
                        <span className="mx-4 font-black text-gray-900 text-lg w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                          className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all"
                        >
                          <FaPlus size={12} />
                        </button>
                      </div>
                      <button 
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="text-gray-300 hover:text-red-500 p-3 rounded-2xl hover:bg-red-50 transition-all"
                        aria-label="Remove item"
                      >
                        <FaTrash size={18} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="sm:text-right w-full sm:w-auto mt-4 sm:mt-0">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Subtotal</span>
                  <div className="text-3xl font-black text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:w-1/3">
            <div className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-indigo-100/50 border border-indigo-50 sticky top-28 overflow-hidden relative">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-indigo-50 rounded-full opacity-50 blur-3xl"></div>
              
              <h2 className="text-3xl font-black mb-8 text-gray-900">Summary</h2>
              <div className="space-y-6 mb-10">
                <div className="flex justify-between text-gray-500 font-bold">
                  <span>Order Subtotal</span>
                  <span className="text-gray-900 font-black">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-bold">
                  <span>Estimated Shipping</span>
                  <span className="text-green-500 font-black uppercase tracking-widest text-xs">Free Express</span>
                </div>
                <div className="flex justify-between text-gray-500 font-bold">
                  <span>Taxes (Included)</span>
                  <span className="text-gray-900 font-black">$0.00</span>
                </div>
                <div className="pt-6 border-t-2 border-dashed border-gray-100 flex justify-between items-end">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 block mb-1">Total to pay</span>
                    <span className="text-5xl font-black text-gray-900 tracking-tighter">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <Link 
                to="/checkout" 
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl hover:bg-indigo-700 transition-all font-black text-center block shadow-xl shadow-indigo-100 hover:shadow-indigo-200 active:scale-95 text-xl"
              >
                Checkout Now
              </Link>
              <p className="mt-6 text-center text-gray-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> 100% Secure Payment
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
