import React from 'react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-50px' }}
      className="bg-[#06144F] text-white w-full py-16 px-8 rounded-t-3xl mt-20"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-4xl tracking-tight text-[#B6A0F2]">
            LiDO<sup className="text-sm">&reg;</sup>
          </h3>
          <p className="text-[#B6A0F2]/70 text-sm max-w-xs mx-auto md:mx-0">
            Beyond silence, we build the eternal. Curated literary pieces for the thoughtful soul.
          </p>
        </div>

        <div className="flex flex-col gap-3 items-center md:items-start text-sm text-white/60">
          <span className="text-white font-semibold mb-2">Explore</span>
          <a href="/" className="hover:text-[#B6A0F2] transition-colors">Home</a>
          <a href="#" className="hover:text-[#B6A0F2] transition-colors">Curated Collection</a>
          <a href="#" className="hover:text-[#B6A0F2] transition-colors">Our Story</a>
        </div>

        <div className="flex flex-col gap-3 items-center md:items-start text-sm text-white/60">
          <span className="text-white font-semibold mb-2">Connect</span>
          <a href="#" className="hover:text-[#B6A0F2] transition-colors">Twitter (X)</a>
          <a href="#" className="hover:text-[#B6A0F2] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#B6A0F2] transition-colors">Contact Us</a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#6C41E4]/25 text-center text-xs text-white/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} LiDO Bookstore. All rights reserved.</p>
        <p>
          Images by{' '}
          <a href="https://unsplash.com/@nixcreative" className="underline hover:text-white/60 transition-colors">
            Tyler Nix
          </a>
        </p>
      </div>
    </motion.footer>
  );
}