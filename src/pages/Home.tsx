import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Hls from 'hls.js';
import { Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { products } from '../data';

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOpacity, setVideoOpacity] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  
  const videoUrl = "https://stream.mux.com/4IMYGcL01xjs7ek5ANO17JC4VQVUTsojZlnw4fXzwSxc.m3u8";

  // Filter products based on search query
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    product.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displayProducts = filteredProducts.slice(0, visibleCount);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    let animationFrameId: number;

    const updateOpacity = () => {
      const currentTime = video.currentTime;
      const duration = video.duration;

      if (!duration || isNaN(duration)) {
        animationFrameId = requestAnimationFrame(updateOpacity);
        return;
      }

      if (currentTime < 0.5) {
        setVideoOpacity(currentTime / 0.5);
      } else if (duration - currentTime < 0.5) {
        setVideoOpacity((duration - currentTime) / 0.5);
      } else {
        setVideoOpacity(1);
      }

      animationFrameId = requestAnimationFrame(updateOpacity);
    };

    const handlePlay = () => {
      animationFrameId = requestAnimationFrame(updateOpacity);
    };

    const handleEnded = () => {
      setVideoOpacity(0);
      cancelAnimationFrame(animationFrameId);
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play().catch((e) => console.error("Playback restart failed:", e));
        }
      }, 100);
    };

    if (Hls.isSupported()) {
      hls = new Hls({ capLevelToPlayerSize: true });
      hls.loadSource(videoUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((e) => console.error("Autoplay prevented:", e));
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = videoUrl;
    }

    video.addEventListener('play', handlePlay);
    video.addEventListener('ended', handleEnded);

    if (!Hls.isSupported()) {
      video.play().catch((e) => console.error("Autoplay prevented:", e));
    }
    
    return () => {
      if (hls) hls.destroy();
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('ended', handleEnded);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="w-full bg-[#FFFFFF] font-sans text-black">
      {/* --- HERO SECTION --- */}
      <div className="relative min-h-screen w-full overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 z-0 overflow-hidden" style={{ top: '300px' }}>
          <video
            ref={videoRef}
            muted
            playsInline
            className="w-full h-full object-cover"
            style={{ opacity: videoOpacity, transition: 'opacity 0.1s linear' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF] via-transparent to-[#FFFFFF]" />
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
            <span className="text-[#000000]">Beyond </span>
            <span className="text-[#6F6F6F] italic">silence,</span>
            <br className="hidden sm:block"/>
            <span className="text-[#000000]"> we build </span>
            <span className="text-[#6F6F6F] italic">the eternal.</span>
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-[#6F6F6F] animate-fade-rise-delay">
            Building platforms for brilliant minds, fearless makers, and thoughtful souls. Through the noise, we craft digital havens for deep work and pure flows.
          </p>
          <button className="rounded-full px-14 py-5 text-base mt-12 bg-[#000000] text-[#FFFFFF] hover:scale-[1.03] transition-transform duration-300 animate-fade-rise-delay-2">
            Begin Journey
          </button>
        </main>
      </div>

      {/* --- PRODUCTS SECTION --- */}
      <div className="relative z-10 bg-white">
        
        {/* Title & Search Wrapper */}
        <div className="max-w-7xl mx-auto px-10 pt-20 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-gray-100 pb-8">
          <div className="text-left">
            <h2 className="font-serif text-4xl mb-2 tracking-tight">Curated Collection</h2>
            <p className="text-lg text-[#6F6F6F] font-sans">A selection of our finest literary pieces</p>
          </div>
          
          <div className="relative w-full md:w-auto">
            <Search className="absolute left-0 bottom-2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search author or title..." 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(6); // reset pagination on new search
              }}
              className="w-full md:w-64 pl-6 pb-1 pt-2 border-b border-gray-200 focus:outline-none focus:border-black transition-colors text-sm bg-transparent placeholder:text-gray-400 text-black"
            />
          </div>
        </div>

        {/* Grid Section */}
        <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 justify-items-center justify-center gap-y-20 gap-x-14 mt-16 mb-5 px-6">
          {displayProducts.map((product) => (
            <div key={product.id} className="w-72 bg-white shadow-md rounded-xl duration-500 hover:scale-[1.02] hover:shadow-xl border border-gray-100 group">
              <Link to={`/product/${product.id}`}>
                <div className="overflow-hidden rounded-t-xl">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="h-80 w-72 object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className="px-4 py-4 w-72">
                  <span className="text-gray-400 mr-3 uppercase text-xs font-semibold tracking-wider font-sans">{product.brand}</span>
                  <p className="text-xl font-serif text-black truncate block capitalize mt-1">{product.name}</p>
                  <div className="flex items-center mt-3">
                    <p className="text-lg font-semibold text-black cursor-auto my-3 font-sans">${product.price}</p>
                    <del>
                      <p className="text-sm text-gray-500 cursor-auto ml-2 font-sans">${product.originalPrice}</p>
                    </del>
                    <div className="ml-auto">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-bag-plus hover:text-gray-600 transition-colors" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z" />
                        <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
          {displayProducts.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-20 font-serif text-2xl">
              No pieces found in the collection.
            </div>
          )}
        </section>

        {/* Load More Button */}
        {visibleCount < filteredProducts.length && (
          <div className="text-center mt-12 mb-20">
            <button 
              onClick={() => setVisibleCount(v => v + 6)}
              className="px-8 py-3 border border-gray-300 rounded-full hover:bg-black hover:text-white transition-colors duration-300 text-sm font-medium"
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
