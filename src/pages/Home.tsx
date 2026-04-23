import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { useVideoPlayer } from '../hooks/useVideoPlayer';
import { products } from '../data';

const VIDEO_URL = 'https://stream.mux.com/4IMYGcL01xjs7ek5ANO17JC4VQVUTsojZlnw4fXzwSxc.m3u8';

export default function Home() {
  const { videoRef, opacity } = useVideoPlayer(VIDEO_URL);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredProducts = useMemo(
    () =>
      products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [searchQuery]
  );

  const displayProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setVisibleCount(6);
  };

  return (
    <div className="w-full bg-[#FAFAFA] font-sans text-[#0A0A0A]">

      {/* ── HERO ── */}
      <div className="relative min-h-screen w-full overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 z-0 overflow-hidden" style={{ top: '300px' }}>
          <video
            ref={videoRef}
            muted
            playsInline
            aria-hidden="true"
            className="w-full h-full object-cover"
            style={{ opacity, transition: 'opacity 0.1s linear' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA] via-transparent to-[#FAFAFA]" />
        </div>

        <Navbar />

        <main
          className="relative z-10 flex flex-col items-center justify-center text-center px-6"
          style={{ paddingTop: 'calc(8rem - 75px)', paddingBottom: '10rem' }}
        >
          <h1
            className="font-serif font-normal text-5xl sm:text-7xl md:text-8xl max-w-7xl animate-fade-rise"
            style={{ lineHeight: 0.95, letterSpacing: '-2.46px' }}
          >
            <span className="text-[#0A0A0A]">Beyond </span>
            <span className="text-[#6C41E4] italic">silence,</span>
            <br className="hidden sm:block" />
            <span className="text-[#0A0A0A]"> we build </span>
            <span className="text-[#6C41E4] italic">the eternal.</span>
          </h1>

          <p className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-[#6F6F6F] animate-fade-rise-delay">
            Building platforms for brilliant minds, fearless makers, and thoughtful souls.
            Through the noise, we craft digital havens for deep work and pure flows.
          </p>

          <button className="rounded-full px-14 py-5 text-base mt-12 bg-[#6C41E4] text-white hover:bg-[#9171EB] hover:scale-[1.03] transition-all duration-300 animate-fade-rise-delay-2 focus-visible:ring-2 focus-visible:ring-[#6C41E4]/50 focus-visible:ring-offset-2">
            Begin Journey
          </button>
        </main>
      </div>

      {/* ── PRODUCTS ── */}
      <div className="relative z-10 bg-[#FAFAFA]">

        {/* Header + search */}
        <div className="max-w-7xl mx-auto px-10 pt-20 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-[#E8E2F8] pb-8">
          <div className="text-left">
            <h2 className="font-serif text-4xl mb-2 tracking-tight">Curated Collection</h2>
            <p className="text-lg text-[#6F6F6F] font-sans">A selection of our finest literary pieces</p>
          </div>

          <div className="relative w-full md:w-auto">
            <Search className="absolute left-0 bottom-2 w-4 h-4 text-[#6C41E4]" />
            <input
              type="text"
              aria-label="Buscar livros por título ou autor"
              placeholder="Search author or title..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full md:w-64 pl-6 pb-1 pt-2 border-b border-[#E8E2F8] focus:outline-none focus:border-[#6C41E4] transition-colors text-sm bg-transparent placeholder:text-gray-400 text-[#0A0A0A]"
            />
          </div>
        </div>

        {/* Grid */}
        <section
          aria-label="Coleção de livros"
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 justify-items-center justify-center gap-y-20 gap-x-14 mt-16 mb-5 px-6"
        >
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {displayProducts.length === 0 && (
            <div className="col-span-full text-center text-[#6F6F6F] py-20 font-serif text-2xl">
              No pieces found in the collection.
            </div>
          )}
        </section>

        {/* Load more */}
        {visibleCount < filteredProducts.length && (
          <div className="text-center mt-12 mb-20">
            <button
              onClick={() => setVisibleCount((v) => v + 6)}
              className="px-8 py-3 border border-[#E8E2F8] rounded-full hover:bg-[#6C41E4] hover:text-white hover:border-[#6C41E4] transition-all duration-300 text-sm font-medium focus-visible:ring-2 focus-visible:ring-[#6C41E4]/50"
            >
              Load More Pieces
            </button>
          </div>
        )}

        <Footer />
      </div>
    </div>
  );
}