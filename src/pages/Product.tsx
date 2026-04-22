import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Truck, Package, RotateCcw } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { products } from '../data';

export default function Product() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  
  const [quantity, setQuantity] = useState(1);
  const [zipcode, setZipcode] = useState('');
  const [shippingCost, setShippingCost] = useState<string | null>(null);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center font-sans">
        <h1 className="text-4xl font-serif mb-4">Product Not Found</h1>
        <Link to="/" className="text-gray-500 hover:text-black underline">Return to Collection</Link>
      </div>
    );
  }

  const handleShippingCalc = () => {
    if (zipcode.length >= 5) {
      setShippingCost('$5.00 Standard (3-5 days)');
    } else {
      setShippingCost('Please enter a valid zip code.');
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-black flex flex-col">
      <Navbar light={false} />

      <main className="flex-grow max-w-7xl mx-auto px-6 py-12 w-full">
        <Link to="/" className="inline-flex items-center text-sm text-gray-500 hover:text-black transition-colors mb-10">
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {/* Left: Image Viewer */}
          <div className="w-full">
            <div className="aspect-[4/5] bg-gray-50 rounded-2xl overflow-hidden shadow-sm">
              <img 
                src={product.img} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col pt-4">
            <span className="uppercase tracking-widest text-xs text-gray-500 font-semibold mb-3">{product.brand}</span>
            <h1 className="text-5xl font-serif mb-4 leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="text-2xl">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-10 w-full md:max-w-md">
              {product.description}
            </p>

            <div className="border-t border-gray-100 py-8 space-y-6">
              {/* Quantity Selector */}
              <div className="flex items-center gap-6">
                <span className="text-sm font-medium w-20">Quantity</span>
                <div className="flex items-center border border-gray-200 rounded-full px-1">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-black"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-black"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <button className="w-full md:w-max px-14 py-4 bg-black text-white rounded-full hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl hover:scale-[1.02] transform duration-300 font-medium">
                Add To Cart - ${(product.price * quantity).toFixed(2)}
              </button>
            </div>

            {/* Shipping Calculator */}
            <div className="border-t border-gray-100 py-8">
              <h3 className="font-semibold mb-4 text-sm flex items-center gap-2">
                <Truck className="w-4 h-4" /> Shipping Estimate
              </h3>
              <div className="flex gap-3 max-w-sm">
                <input 
                  type="text" 
                  placeholder="Zip Code" 
                  value={zipcode}
                  onChange={(e) => setZipcode(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-black"
                />
                <button 
                  onClick={handleShippingCalc}
                  className="px-4 py-2 bg-gray-100 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors whitespace-nowrap"
                >
                  Calculate
                </button>
              </div>
              {shippingCost && (
                <p className="text-sm mt-3 text-gray-600 fade-in">{shippingCost}</p>
              )}
            </div>

            {/* Minor Details */}
            <div className="border-t border-gray-100 pt-8 grid grid-cols-2 gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2"><Package className="w-4 h-4" /> Hardcover, {product.pages} pages</div>
              <div className="flex items-center gap-2"><RotateCcw className="w-4 h-4" /> 30-day returns</div>
            </div>
            
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
