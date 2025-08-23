import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  structured_data?: object;
}

export default function SEOHead({
  title = "Graphmeg - Jasa Desain Grafis dan Percetakan Profesional",
  description = "Graphmeg menyediakan jasa desain grafis profesional dan percetakan berkualitas tinggi. Layanan logo, brosur, banner, kartu nama, dan branding lengkap.",
  keywords = "jasa desain grafis, percetakan, logo design, brosur, banner, kartu nama, branding, printing, graphic design Indonesia",
  image = "/og-image.jpg",
  url = "https://graphmeg.co",
  type = "website",
  structured_data
}: SEOProps) {

  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta tags
    const updateMetaTag = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      
      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    // Basic meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    
    // Open Graph tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', image, true);
    updateMetaTag('og:url', url, true);
    updateMetaTag('og:type', type, true);
    
    // Twitter tags
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', image);

    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    // Add structured data if provided
    if (structured_data) {
      let script = document.querySelector('script[type="application/ld+json"]#page-structured-data');
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.id = 'page-structured-data';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structured_data);
    }

  }, [title, description, keywords, image, url, type, structured_data]);

  return null; // This component doesn't render anything
}