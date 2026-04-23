import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onAddToCart?: (id: number) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <article className="group w-72 bg-white rounded-2xl border border-[#E8E2F8] hover:border-[#6C41E4]/40 shadow-sm hover:shadow-[0_8px_32px_rgba(108,65,228,0.13)] transition-all duration-300">
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden rounded-t-2xl">
          <img
            src={product.img}
            alt={`Capa: ${product.name} — ${product.brand}`}
            loading="lazy"
            decoding="async"
            className="h-80 w-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-[#6C41E4] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
        </div>

        <div className="px-4 py-4">
          <span className="text-[#6C41E4] uppercase text-xs font-semibold tracking-wider font-sans">
            {product.brand}
          </span>
          <p className="text-xl font-serif text-[#0A0A0A] truncate mt-1">
            {product.name}
          </p>
          <div className="flex items-center mt-3">
            <p className="text-lg font-semibold text-[#0A0A0A] font-sans my-3">
              ${product.price}
            </p>
            <del>
              <p className="text-sm text-gray-400 ml-2 font-sans">${product.originalPrice}</p>
            </del>
            <button
              aria-label={`Adicionar ${product.name} ao carrinho`}
              onClick={(e) => {
                e.preventDefault();
                onAddToCart?.(product.id);
              }}
              className="ml-auto p-2 rounded-full hover:bg-[#EDE8FC] transition-colors"
            >
              <ShoppingBag className="w-5 h-5 text-[#6C41E4]" />
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}