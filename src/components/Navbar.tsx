import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ light = false }: { light?: boolean }) {
  const textColorClass = light ? 'text-white' : 'text-[#000000]';
  const logoColorClass = light ? 'text-white' : 'text-[#000000]';
  const btnBg = light ? 'bg-white' : 'bg-[#000000]';
  const btnText = light ? 'text-black' : 'text-[#FFFFFF]';

  return (
    <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto w-full">
      <Link to="/" className={`text-3xl tracking-tight font-serif ${logoColorClass}`}>
        LiDO<sup>&reg;</sup>
      </Link>
      
      <div className="hidden md:flex gap-8 text-sm">
        <Link to="/" className={`${textColorClass} font-medium transition-colors hover:opacity-70`}>Home</Link>
        {/* Removed Studio, About, Journal, Reach Us as requested */}
      </div>

      <button className={`hidden sm:block rounded-full px-6 py-2.5 text-sm ${btnBg} ${btnText} hover:scale-105 transition-transform duration-300`}>
        Begin Journey
      </button>
    </nav>
  );
}
