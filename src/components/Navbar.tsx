import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, FileText } from 'lucide-react';
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-brand-900 p-1.5 rounded-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-brand-900">
                DERMA
              </span>
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium text-brand-900 bg-white border border-brand-200 rounded-lg hover:bg-brand-50 transition-colors">
              
              Log In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-sm font-medium text-white bg-brand-900 rounded-lg hover:bg-brand-800 shadow-sm transition-colors">
              
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100">
              
              {isOpen ?
              <X className="h-6 w-6" /> :

              <Menu className="h-6 w-6" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen &&
      <div className="md:hidden bg-white border-b border-slate-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
            to="/login"
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand-900 hover:bg-brand-50"
            onClick={() => setIsOpen(false)}>
            
              Log In
            </Link>
            <Link
            to="/register"
            className="block px-3 py-2 rounded-md text-base font-medium text-brand-900 bg-brand-50"
            onClick={() => setIsOpen(false)}>
            
              Get Started
            </Link>
          </div>
        </div>
      }
    </nav>);

}