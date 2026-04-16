import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
          </Routes>
        </main>
        <footer className="bg-white border-t border-gray-100 py-10 text-center text-gray-500 text-sm mt-auto">
          <div className="container mx-auto px-4">
            <p className="font-medium">© {new Date().getFullYear()} FakeStore. Premium Shopping Experience.</p>
            <p className="mt-2 text-gray-400">Handcrafted with care for modern shoppers.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
