import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Truck, Package, RotateCcw } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { products } from '../data';

export default function Product() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  const [quantity, setQuantity] = useState(1);
  const [zipcode, setZipcode] = useState('');
  const [shippingCost, setShippingCost] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center font-sans">
        <h1 className="text-4xl font-serif mb-4">Product Not Found</h1>
        <Link to="/" className="text-[#6C41E4] hover:text-[#9171EB] underline transition-colors">
          Return to Collection
        </Link>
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
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-[#0A0A0A] flex flex-col">
      <Navbar variant="dark" />

      <main className="flex-grow max-w-7xl mx-auto px-6 py-12 w-full">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-[#6F6F6F] hover:text-[#6C41E4] transition-colors mb-10"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">

          {/* Left: Image */}
          <div className="w-full">
            <div className="aspect-[4/5] bg-[#EDE8FC]/30 rounded-2xl overflow-hidden shadow-sm">
              <img
                src={product.img}
                alt={`Capa: ${product.name} — ${product.brand}`}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col pt-4">
            <span className="uppercase tracking-widest text-xs text-[#6C41E4] font-semibold mb-3">
              {product.brand}
            </span>
            <h1 className="text-5xl font-serif mb-4 leading-tight">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-2xl font-semibold">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-[#6F6F6F] leading-relaxed mb-10 w-full md:max-w-md">
              {product.description}
            </p>

            <div className="border-t border-[#E8E2F8] py-8 space-y-6">
              {/* Quantity */}
              <div className="flex items-center gap-6">
                <span className="text-sm font-medium w-20">Quantity</span>
                <div className="flex items-center border border-[#E8E2F8] rounded-full px-1">
                  <button
                    aria-label="Diminuir quantidade"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center text-[#6F6F6F] hover:text-[#6C41E4] transition-colors"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                  <button
                    aria-label="Aumentar quantidade"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-[#6F6F6F] hover:text-[#6C41E4] transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to cart */}
              <button className="w-full md:w-max px-14 py-4 bg-[#6C41E4] text-white rounded-full hover:bg-[#9171EB] transition-all shadow-lg hover:shadow-[0_8px_24px_rgba(108,65,228,0.3)] hover:scale-[1.02] transform duration-300 font-medium focus-visible:ring-2 focus-visible:ring-[#6C41E4]/50 focus-visible:ring-offset-2">
                Add To Cart — ${(product.price * quantity).toFixed(2)}
              </button>
            </div>

            {/* Shipping */}
            <div className="border-t border-[#E8E2F8] py-8">
              <h3 className="font-semibold mb-4 text-sm flex items-center gap-2 text-[#0A0A0A]">
                <Truck className="w-4 h-4 text-[#6C41E4]" /> Shipping Estimate
              </h3>
              <div className="flex gap-3 max-w-sm">
                <input
                  type="text"
                  placeholder="Zip Code"
                  value={zipcode}
                  onChange={(e) => setZipcode(e.target.value)}
                  className="w-full border border-[#E8E2F8] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#6C41E4] focus:ring-2 focus:ring-[#6C41E4]/10 transition-all bg-white"
                />
                <button
                  onClick={handleShippingCalc}
                  className="px-4 py-2 bg-[#EDE8FC] text-[#6C41E4] rounded-lg text-sm font-medium hover:bg-[#DBD0F8] transition-colors whitespace-nowrap"
                >
                  Calculate
                </button>
              </div>
              {shippingCost && (
                <p className="text-sm mt-3 text-[#6F6F6F]">{shippingCost}</p>
              )}
            </div>

            {/* Details */}
            <div className="border-t border-[#E8E2F8] pt-8 grid grid-cols-2 gap-4 text-sm text-[#6F6F6F]">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-[#6C41E4]" />
                Hardcover, {product.pages} pages
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-[#6C41E4]" />
                30-day returns
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}