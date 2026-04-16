import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { FaPlus, FaSearch } from 'react-icons/fa';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://api.escuelajs.co/api/v1/products');
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-indigo-600 border-opacity-50"></div>
        <div className="absolute top-0 left-0 animate-ping rounded-full h-16 w-16 border-4 border-indigo-600 border-opacity-20"></div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-indigo-600 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-400 rounded-full opacity-10 blur-3xl"></div>
        
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">Summer <span className="text-indigo-200">Collection</span></h1>
          <p className="text-xl md:text-2xl text-indigo-100 max-w-2xl mx-auto mb-10 font-medium">Discover premium quality products at unbeatable prices. Elevate your lifestyle today.</p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold hover:bg-indigo-50 transition-all shadow-lg">Shop Now</button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all">Learn More</button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-indigo-600 font-black uppercase tracking-widest text-sm">New Arrivals</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Latest Products</h2>
          </div>
          <div className="relative w-full md:w-96">
            <input type="text" placeholder="Search products..." className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-[2rem] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 p-2 flex flex-col border border-gray-100 group relative">
              <div className="absolute top-6 right-6 z-10">
                <span className="bg-white/90 backdrop-blur-sm text-indigo-600 px-3 py-1 rounded-full text-xs font-black shadow-sm">NEW</span>
              </div>
              
              <Link to={`/product/${product.id}`} className="block overflow-hidden rounded-[1.8rem] bg-gray-50 aspect-square mb-4 relative">
                <img 
                  src={product.images && product.images[0]} 
                  alt={product.title} 
                  className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-indigo-600/0 group-hover:bg-indigo-600/5 transition-colors duration-500"></div>
              </Link>

              <div className="px-6 pb-6 pt-2 flex-grow flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">{product.category?.name}</span>
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-lg font-bold mb-3 text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                    {product.title}
                  </h3>
                </Link>
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-2xl font-black text-gray-900">${product.price.toFixed(2)}</p>
                  <button 
                    onClick={() => dispatch(addToCart({ ...product, image: product.images[0] }))}
                    className="bg-gray-900 text-white p-3 rounded-2xl hover:bg-indigo-600 transition-all shadow-lg hover:shadow-indigo-200 active:scale-90"
                    aria-label="Add to cart"
                  >
                    <FaPlus size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
