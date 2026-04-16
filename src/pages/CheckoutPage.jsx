import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCart, selectCartTotal, clearCart, selectCheckoutInfo, updateCheckoutInfo } from '../redux/cartSlice';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaCheckCircle, FaLock } from 'react-icons/fa';

const CheckoutPage = () => {
  const cart = useSelector(selectCart);
  const cartTotal = useSelector(selectCartTotal);
  const checkoutInfo = useSelector(selectCheckoutInfo);
  const dispatch = useDispatch();
  const [isOrdered, setIsOrdered] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateCheckoutInfo({ [name]: value }));
  };

  const handleOrder = (e) => {
    e.preventDefault();
    setIsOrdered(true);
    dispatch(clearCart());
  };

  if (isOrdered) return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-6 px-4 py-12">
      <div className="bg-green-100 p-6 rounded-full animate-pulse">
        <FaCheckCircle size={80} className="text-green-500" />
      </div>
      <h2 className="text-3xl md:text-5xl font-black text-gray-900 text-center">Order Confirmed!</h2>
      <p className="text-gray-500 text-base md:text-lg text-center max-w-md">Your items are being prepared. You'll receive a confirmation email at <span className="font-bold text-indigo-600">{checkoutInfo.email}</span> shortly.</p>
      <Link to="/" className="bg-indigo-600 text-white px-10 py-4 rounded-2xl hover:bg-indigo-700 transition-all font-bold shadow-xl hover:shadow-indigo-200 active:scale-95">
        Continue Shopping
      </Link>
    </div>
  );

  if (cart.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4 px-4 text-center">
      <div className="bg-gray-100 p-8 rounded-full mb-4">
        <FaArrowLeft size={40} className="text-gray-400" />
      </div>
      <h2 className="text-2xl font-bold text-gray-500">Your cart is empty!</h2>
      <Link to="/" className="text-indigo-600 font-bold hover:text-indigo-700 flex items-center gap-2 transition-colors">
        <FaArrowLeft /> Back to Home
      </Link>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">Checkout</h1>
          <p className="text-gray-500 mt-2 flex items-center justify-center md:justify-start gap-2">
            <FaLock size={14} /> Secure Encrypted Transaction
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-3/5 space-y-10 order-2 lg:order-1">
            <form onSubmit={handleOrder} className="space-y-10">
              <section className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
                <h2 className="text-2xl font-bold mb-8 text-gray-800">Shipping Details</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">First Name</label>
                      <input name="firstName" value={checkoutInfo.firstName} onChange={handleInputChange} type="text" placeholder="John" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all outline-none" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Last Name</label>
                      <input name="lastName" value={checkoutInfo.lastName} onChange={handleInputChange} type="text" placeholder="Doe" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all outline-none" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                    <input name="email" value={checkoutInfo.email} onChange={handleInputChange} type="email" placeholder="john@example.com" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all outline-none" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Street Address</label>
                    <input name="address" value={checkoutInfo.address} onChange={handleInputChange} type="text" placeholder="123 Shopping St" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all outline-none" required />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">City</label>
                      <input name="city" value={checkoutInfo.city} onChange={handleInputChange} type="text" placeholder="New York" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all outline-none" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Zip Code</label>
                      <input name="zip" value={checkoutInfo.zip} onChange={handleInputChange} type="text" placeholder="10001" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all outline-none" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Country</label>
                      <input name="country" value={checkoutInfo.country} onChange={handleInputChange} type="text" placeholder="USA" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all outline-none" required />
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
                <h2 className="text-2xl font-bold mb-8 text-gray-800">Payment Information</h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Card Number</label>
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all outline-none" required />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Expiry Date</label>
                      <input type="text" placeholder="MM/YY" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all outline-none" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">CVV</label>
                      <input type="text" placeholder="123" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all outline-none" required />
                    </div>
                  </div>
                </div>
              </section>
              
              <button 
                type="submit"
                className="w-full bg-indigo-600 text-white py-5 rounded-3xl hover:bg-indigo-700 transition-all font-black text-xl shadow-xl hover:shadow-indigo-200 active:scale-95 block lg:hidden"
              >
                Complete Purchase (${cartTotal.toFixed(2)})
              </button>
            </form>
          </div>
          
          <div className="lg:w-2/5 order-1 lg:order-2">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 sticky top-12">
              <h2 className="text-2xl font-bold mb-8 text-gray-900">Order Summary</h2>
              <div className="space-y-6 max-h-[30rem] overflow-y-auto pr-4 mb-8 custom-scrollbar">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center group">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-50 rounded-2xl p-2 border border-gray-100 group-hover:border-indigo-200 transition-colors">
                        <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 line-clamp-1 text-sm">{item.title}</h4>
                        <p className="text-xs text-gray-400 font-medium">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold text-indigo-600">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-8 space-y-4">
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Subtotal</span>
                  <span className="text-gray-900">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Shipping</span>
                  <span className="text-green-500 font-bold uppercase tracking-widest text-xs">Free Express</span>
                </div>
                <div className="flex justify-between items-end pt-4">
                  <div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Total Amount</span>
                    <span className="text-4xl font-black text-gray-900">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
                <button 
                  onClick={(e) => handleOrder(e)}
                  className="hidden lg:block w-full bg-indigo-600 text-white py-5 rounded-2xl hover:bg-indigo-700 transition-all font-black text-xl shadow-xl hover:shadow-indigo-200 active:scale-95 mt-8"
                >
                  Place Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
