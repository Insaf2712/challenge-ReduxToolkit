import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { FaShoppingCart, FaArrowLeft, FaCheckCircle, FaTruck, FaShieldAlt } from 'react-icons/fa';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching product details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-indigo-600 border-opacity-50"></div>
        <div className="absolute top-0 left-0 animate-ping rounded-full h-16 w-16 border-4 border-indigo-600 border-opacity-20"></div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="flex flex-col justify-center items-center min-h-[70vh] space-y-6 px-4 text-center bg-gray-50">
      <div className="bg-red-50 p-8 rounded-full">
        <FaArrowLeft size={40} className="text-red-400" />
      </div>
      <h2 className="text-3xl font-black text-gray-900 tracking-tight">Product not found!</h2>
      <Link to="/" className="text-indigo-600 font-bold hover:text-indigo-700 flex items-center gap-2 transition-all hover:gap-4">
        <FaArrowLeft /> Back to Home
      </Link>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen py-8 md:py-16">
      <div className="container mx-auto px-4">
        <Link to="/" className="inline-flex items-center text-gray-500 font-bold hover:text-indigo-600 mb-10 transition-all hover:-translate-x-2 group">
          <div className="bg-white p-3 rounded-xl shadow-sm mr-4 group-hover:bg-indigo-50 transition-colors">
            <FaArrowLeft size={14} />
          </div>
          Back to Products
        </Link>
        
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-indigo-100/50 p-6 md:p-12 flex flex-col lg:flex-row gap-12 lg:gap-20 border border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-indigo-50 rounded-full opacity-50 blur-3xl"></div>
          
          <div className="lg:w-1/2 flex flex-col gap-6">
            <div className="bg-gray-50 rounded-[2.5rem] p-8 md:p-12 flex justify-center items-center border border-gray-100 group overflow-hidden relative aspect-square">
              <img 
                src={product.images && product.images[0]} 
                alt={product.title} 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out z-10" 
              />
              <div className="absolute inset-0 bg-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images?.slice(0, 3).map((img, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl p-3 border border-gray-100 cursor-pointer hover:border-indigo-200 transition-colors aspect-square">
                  <img src={img} alt={`${product.title} ${idx}`} className="w-full h-full object-contain" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 flex flex-col justify-between py-4 relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-100">
                  {product.category?.name}
                </span>
                <span className="flex items-center gap-1 text-green-500 text-xs font-black uppercase tracking-widest">
                  <FaCheckCircle size={10} /> In Stock
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-black mb-6 text-gray-900 leading-tight tracking-tight">{product.title}</h1>
              
              <div className="flex items-end gap-3 mb-10">
                <p className="text-5xl font-black text-gray-900 tracking-tighter">${product.price.toFixed(2)}</p>
                <p className="text-gray-400 font-bold mb-1 line-through">${(product.price * 1.2).toFixed(2)}</p>
              </div>

              <div className="space-y-8 mb-12">
                <div>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Description</h4>
                  <p className="text-gray-600 leading-relaxed text-lg font-medium">{product.description}</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="bg-white p-3 rounded-xl shadow-sm text-indigo-600">
                      <FaTruck size={18} />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-sm">Free Express</h5>
                      <p className="text-xs text-gray-500 mt-1">Delivery in 2-3 business days</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="bg-white p-3 rounded-xl shadow-sm text-indigo-600">
                      <FaShieldAlt size={18} />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-sm">1-Year Warranty</h5>
                      <p className="text-xs text-gray-500 mt-1">Official brand protection</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => dispatch(addToCart({ ...product, image: product.images[0] }))}
              className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] hover:bg-indigo-700 active:scale-95 transition-all font-black text-2xl flex items-center justify-center gap-4 shadow-2xl shadow-indigo-100 hover:shadow-indigo-200"
            >
              <FaShoppingCart size={24} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
