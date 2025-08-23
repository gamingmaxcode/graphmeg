import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Subscribe:", email);
    setEmail("");
  };

  return (
    <footer className="bg-brand-white border-t border-brand-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h4 className="text-xl font-semibold text-brand-black mb-4">Graphmeg</h4>
            <p className="text-brand-grey mb-6">
              Wujudkan ide kreatif bisnis Anda dengan layanan desain grafis dan percetakan profesional.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-6">
              <a 
                href="https://www.instagram.com/graphmeg.co?igsh=NGwwZXg4emxyeWgz&utm_source=qr" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center space-y-1 text-brand-grey hover:text-brand-black transition-colors"
                data-testid="link-instagram"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span className="text-xs">Instagram</span>
              </a>
              <a 
                href="https://shopee.co.id/graphmeg.co" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center space-y-1 text-brand-grey hover:text-brand-black transition-colors"
                data-testid="link-shopee"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v10z"/>
                </svg>
                <span className="text-xs">Shopee</span>
              </a>
              <a 
                href="https://wa.me/6281347777683" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center space-y-1 text-brand-grey hover:text-brand-black transition-colors"
                data-testid="link-whatsapp"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                <span className="text-xs">WhatsApp</span>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h5 className="font-medium text-brand-black mb-4">Tautan Cepat</h5>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-brand-grey hover:text-brand-black transition-colors" data-testid="link-about">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="/contact" className="text-brand-grey hover:text-brand-black transition-colors" data-testid="link-contact">
                  Kontak
                </a>
              </li>
              <li>
                <a href="/faq" className="text-brand-grey hover:text-brand-black transition-colors" data-testid="link-faq">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/shipping" className="text-brand-grey hover:text-brand-black transition-colors" data-testid="link-shipping">
                  Info Pengiriman
                </a>
              </li>
            </ul>
          </div>
          
          {/* Categories */}
          <div>
            <h5 className="font-medium text-brand-black mb-4">Layanan</h5>
            <ul className="space-y-2">
              <li>
                <a href="/design" className="text-brand-grey hover:text-brand-black transition-colors" data-testid="link-design">
                  Desain Grafis
                </a>
              </li>
              <li>
                <a href="/printing" className="text-brand-grey hover:text-brand-black transition-colors" data-testid="link-printing">
                  Percetakan
                </a>
              </li>
              <li>
                <a href="/branding" className="text-brand-grey hover:text-brand-black transition-colors" data-testid="link-branding">
                  Branding
                </a>
              </li>
              <li>
                <a href="/digital-marketing" className="text-brand-grey hover:text-brand-black transition-colors" data-testid="link-digital">
                  Digital Marketing
                </a>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h5 className="font-medium text-brand-black mb-4">Tetap Terhubung</h5>
            <p className="text-brand-grey mb-4">
              Berlangganan untuk mendapatkan update layanan terbaru dan penawaran khusus.
            </p>
            <form onSubmit={handleSubscribe} className="flex">
              <Input
                type="email"
                placeholder="Masukkan email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-r-none border-r-0 focus:border-brand-black"
                data-testid="input-newsletter-email"
              />
              <Button
                type="submit"
                className="bg-brand-black text-brand-white px-4 rounded-l-none hover:bg-gray-800"
                data-testid="button-newsletter-subscribe"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </form>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-brand-border mt-8 pt-8 text-center">
          <p className="text-brand-grey">&copy; 2024 Graphmeg. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
