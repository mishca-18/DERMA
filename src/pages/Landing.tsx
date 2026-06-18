import React from 'react';
import { Link } from 'react-router-dom';
import { UploadCloud, FileSearch, Activity, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
export function Landing() {
  const welcomeText = 'READY WITH DERMA';
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-brand-200 selection:text-brand-900">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-sm font-medium mb-8 border border-brand-100">
              <span className="flex h-2 w-2 rounded-full bg-brand-500 mr-2"></span>
              Document management simplified
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
              Your documents,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-900">
                beautifully organized.
              </span>
            </h1>
            <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto mb-10">
              DERMA is the modern, secure way to store, view, and track all your
              important files in one place. No clutter, just productivity.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-brand-900 rounded-xl hover:bg-brand-800 shadow-lg shadow-brand-900/20 transition-all hover:-translate-y-0.5">
                
                Get Started for Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all">
                
                Log In
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="py-24 bg-white border-y border-slate-100">
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900">
                Everything you need to manage files
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Powerful features wrapped in a clean, intuitive interface.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-brand-200 hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <UploadCloud className="h-6 w-6 text-brand-700" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  Upload & Store
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Drag and drop your documents securely. We support PDF, Word,
                  Excel, PowerPoint, CSV, and plain text files.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-brand-200 hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <FileSearch className="h-6 w-6 text-brand-700" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  View Documents
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Preview your files directly in the browser without downloading
                  them. Fast, secure, and seamless inline viewing.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-brand-200 hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Activity className="h-6 w-6 text-brand-700" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  Track Activity
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Keep tabs on everything. View detailed analytics on uploads
                  and downloads, and browse the full activity log.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Welcome Hover Section */}
        <section className="bg-navy-900 py-32 overflow-hidden flex items-center justify-center group cursor-default">
          <h2 className="text-[clamp(48px,8vw,96px)] font-black tracking-tighter flex flex-wrap justify-center gap-x-4 px-4">
            {welcomeText.split(' ').map((word, wordIndex) =>
            <div key={wordIndex} className="flex">
                {word.split('').map((letter, letterIndex) => {
                // Calculate a global index for the delay
                const globalIndex =
                welcomeText.substring(0, welcomeText.indexOf(word)).length +
                letterIndex;
                return (
                  <span
                    key={letterIndex}
                    className="text-slate-800 transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:text-white group-hover:-translate-y-2"
                    style={{
                      transitionDelay: `${globalIndex * 50}ms`
                    }}>
                    
                      {letter}
                    </span>);

              })}
              </div>
            )}
          </h2>
        </section>
      </main>

      <Footer />
    </div>);

}