import { useState } from "react";
import { Link } from "wouter";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-brand-white border-b border-brand-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center cursor-pointer" data-testid="link-logo">
              <h1 className="text-2xl font-semibold text-brand-black">Graphmeg</h1>
              <span className="ml-2 text-sm text-brand-grey hidden sm:block">
                Make your ideas become true
              </span>
            </div>
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/">
              <a className="text-brand-text hover:text-brand-black transition-colors" data-testid="link-products">
                Products
              </a>
            </Link>
            <a href="#categories" className="text-brand-text hover:text-brand-black transition-colors" data-testid="link-categories">
              Categories
            </a>
            <a href="#flash-sale" className="text-brand-text hover:text-brand-black transition-colors" data-testid="link-flash-sale">
              Flash Sale
            </a>
            <Link href="/admin">
              <a className="text-brand-text hover:text-brand-black transition-colors" data-testid="link-admin">
                Admin
              </a>
            </Link>
          </nav>
          
          {/* Search & Cart */}
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              className="p-2 hover:bg-brand-bg rounded-lg transition-colors"
              data-testid="button-search"
            >
              <Search className="h-5 w-5 text-brand-text" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="p-2 hover:bg-brand-bg rounded-lg transition-colors relative"
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5 text-brand-text" />
              <span className="absolute -top-1 -right-1 bg-brand-black text-brand-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden p-2 hover:bg-brand-bg rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-menu"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 text-brand-text" />
              ) : (
                <Menu className="h-5 w-5 text-brand-text" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-brand-border py-4">
            <nav className="flex flex-col space-y-4">
              <Link href="/">
                <a className="text-brand-text hover:text-brand-black transition-colors" data-testid="link-mobile-products">
                  Products
                </a>
              </Link>
              <a href="#categories" className="text-brand-text hover:text-brand-black transition-colors" data-testid="link-mobile-categories">
                Categories
              </a>
              <a href="#flash-sale" className="text-brand-text hover:text-brand-black transition-colors" data-testid="link-mobile-flash-sale">
                Flash Sale
              </a>
              <Link href="/admin">
                <a className="text-brand-text hover:text-brand-black transition-colors" data-testid="link-mobile-admin">
                  Admin
                </a>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
