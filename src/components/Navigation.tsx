import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScroll, setHasScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScroll(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['About', 'Work', 'Skills', 'Services', 'Contact'];

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 px-8 py-6 transition-all duration-300 ${
          hasScroll
            ? 'bg-stone-50/80 backdrop-blur-sm border-b border-stone-200/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="text-2xl font-light tracking-tight">
            Shubham Shelar
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-12">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm uppercase tracking-wider text-stone-600 hover:text-stone-950 transition-colors"
              >
                {item}
              </a>
            ))}
            <a href="#contact" className="px-6 py-2 bg-stone-950 text-stone-50 text-sm uppercase tracking-wider rounded-sm hover:bg-stone-800 transition-colors">
              Let's Work Together
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-30 bg-stone-50 pt-24">
          <div className="flex flex-col gap-8 px-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-2xl uppercase tracking-wide"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsOpen(false)} className="w-full py-4 bg-stone-950 text-stone-50 uppercase tracking-wider rounded-sm mt-8 text-center">
              Let's Work Together
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
