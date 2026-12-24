'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleReadinessClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (pathname === '/') {
      document.getElementById('readiness')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#readiness';
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-h4 font-serif text-brand-blue font-semibold no-underline hover:opacity-80"
        >
          Acmewill.ai
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/blogs"
            className={`text-base no-underline transition-colors duration-200 ${
              pathname === '/blogs'
                ? 'text-brand-blue font-medium'
                : 'text-brand-blue/70 hover:text-brand-blue/90'
            }`}
          >
            Blogs
          </Link>

          {/* <Link
            href="/estate-planning"
            className={`text-base no-underline transition-colors duration-200 ${
              pathname === '/estate-planning'
                ? 'text-brand-blue font-medium'
                : 'text-brand-blue/70 hover:text-brand-blue/90'
            }`}
          >
            Estate Planning
          </Link> */}

          <Button
            onClick={handleReadinessClick}
            className="bg-[#23323B] text-white hover:bg-[#2E3D46] text-base px-4"
          >
            Speak to a legal expert
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden border-gray-200 bg-white">
          <nav className="flex flex-col px-6 py-4 gap-3">
            <Link
              href="/blogs"
              className="text-base text-brand-blue/70 hover:text-brand-blue/90 no-underline py-2 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blogs
            </Link>

            {/* <Link
              href="/about"
              className="text-base text-brand-blue/70 hover:text-brand-blue/90 no-underline py-2 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link> */}

            {/* <Link
              href="/estate-planning"
              className="text-base text-brand-blue/70 hover:text-brand-blue/90 no-underline py-2 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Estate Planning
            </Link> */}

            <Button
              onClick={handleReadinessClick}
              className="bg-[#23323B] text-white hover:bg-[#2E3D46] text-base px-4 w-full justify-start"
            >
              Speak to a legal expert
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
