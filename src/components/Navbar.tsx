import React from 'react';
import { Link, useLocation } from 'react-router-dom';

type NavbarVariant = 'dark' | 'light' | 'purple';

interface NavbarProps {
  variant?: NavbarVariant;
}

const variants: Record<NavbarVariant, { text: string; logo: string; btn: string }> = {
  dark:   {
    text: 'text-[#0A0A0A]',
    logo: 'text-[#0A0A0A]',
    btn:  'bg-[#6C41E4] text-white hover:bg-[#9171EB]',
  },
  light:  {
    text: 'text-white',
    logo: 'text-white',
    btn:  'bg-white text-[#6C41E4] hover:bg-[#EDE8FC]',
  },
  purple: {
    text: 'text-white',
    logo: 'text-white',
    btn:  'bg-white text-[#6C41E4] hover:bg-[#EDE8FC]',
  },
};

export default function Navbar({ variant = 'dark' }: NavbarProps) {
  const { text, logo, btn } = variants[variant];
  const location = useLocation();

  return (
    <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto w-full">
      <Link
        to="/"
        className={`text-3xl tracking-tight font-serif ${logo} transition-opacity hover:opacity-80`}
      >
        LiDO<sup className="text-sm">&reg;</sup>
      </Link>

      <div className="hidden md:flex gap-8 text-sm">
        <Link
          to="/"
          aria-current={location.pathname === '/' ? 'page' : undefined}
          className={`${text} font-medium transition-opacity hover:opacity-70`}
        >
          Home
        </Link>
      </div>

      <button
        className={`hidden sm:block rounded-full px-6 py-2.5 text-sm font-medium ${btn} transition-all duration-200 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-[#6C41E4]/50 focus-visible:ring-offset-2`}
      >
        Begin Journey
      </button>
    </nav>
  );
}