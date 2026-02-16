"use client";

import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToHowItWorks = () => {
    const element = document.getElementById("how-it-works");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileMenuOpen(false);
    }
  };

  const handleSignIn = () => {
    // TODO: Implement sign in functionality
    alert("Sign in functionality coming soon!");
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left: Menu Button (Mobile) + Logo */}
            <div className="flex items-center gap-3 md:gap-4">
              {/* Mobile Menu Toggle */}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                  if (onMenuClick) onMenuClick();
                }}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-gray-700" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700" />
                )}
              </button>

              {/* Logo */}
              <div className="flex items-center gap-2 cursor-pointer group">
                <div className="bg-linear-to-br from-indigo-600 to-purple-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h1 className="text-xl md:text-2xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  CareerMate
                </h1>
              </div>
            </div>

            {/* Right: Navigation */}
            <nav className="flex items-center gap-3 md:gap-6">
              {/* How it works - Hidden on small mobile */}
              <button
                onClick={scrollToHowItWorks}
                className="hidden sm:inline-block text-sm md:text-base text-gray-600 hover:text-indigo-600 transition-colors font-medium"
              >
                How it works
              </button>

              {/* Sign In Button */}
              <button
                onClick={handleSignIn}
                className="px-4 md:px-6 py-2 md:py-2.5 text-sm md:text-base font-medium text-indigo-600 border-2 border-indigo-600 rounded-lg hover:bg-indigo-50 active:scale-95 transition-all"
              >
                Sign In
              </button>
            </nav>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-2">
              <button
                onClick={scrollToHowItWorks}
                className="w-full text-left px-4 py-3 text-base text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition-colors font-medium"
              >
                How it works
              </button>
              <button
                onClick={() => {
                  handleSignIn();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-3 text-base text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors font-medium"
              >
                Sign In
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
