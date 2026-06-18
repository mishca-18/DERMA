import React from 'react';
import { Link } from 'react-router-dom';
export function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm">&copy; 2025 DERMA. All rights reserved.</div>

          <div className="flex space-x-6 text-sm">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>

          <div className="text-sm text-slate-400">
            Built by{' '}
            <span className="text-brand-300 font-medium">Random_Dev_Guy</span>
          </div>
        </div>
      </div>
    </footer>);

}