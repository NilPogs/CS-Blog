'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-gray-900 border-b border-orange-500/30 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-xl">CS</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                CS2 Blog
              </h1>
              <p className="text-xs text-gray-400">Counter-Strike Hub</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-300 hover:text-orange-400 transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              href="/posts" 
              className="text-gray-300 hover:text-orange-400 transition-colors font-medium"
            >
              Posts
            </Link>
            <Link 
              href="/categories" 
              className="text-gray-300 hover:text-orange-400 transition-colors font-medium"
            >
              Categories
            </Link>
            <Link 
              href="/about" 
              className="text-gray-300 hover:text-orange-400 transition-colors font-medium"
            >
              About
            </Link>
            <Link
              href="/admin"
              className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors font-medium"
            >
              Admin
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-orange-400 rounded transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/posts"
              className="block px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-orange-400 rounded transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Posts
            </Link>
            <Link
              href="/categories"
              className="block px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-orange-400 rounded transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Categories
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-orange-400 rounded transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/admin"
              className="block px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Admin
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
