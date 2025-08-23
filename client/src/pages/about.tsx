import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function About() {
  const structured_data = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Graphmeg",
    "description": "Graphmeg adalah perusahaan jasa desain grafis dan percetakan profesional yang berkomitmen mewujudkan ide kreatif bisnis Anda.",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "Graphmeg",
      "description": "Jasa desain grafis dan percetakan profesional",
      "url": "https://graphmeg.co"
    }
  };

  return (
    <div className="min-h-screen bg-brand-white">
      <SEOHead
        title="Tentang Kami - Graphmeg | Jasa Desain Grafis dan Percetakan Profesional"
        description="Graphmeg adalah perusahaan jasa desain grafis dan percetakan profesional yang berkomitmen mewujudkan ide kreatif bisnis Anda dengan tagline Make your ideas become true."
        keywords="tentang graphmeg, profil perusahaan, jasa desain grafis indonesia, percetakan profesional"
        url="https://graphmeg.co/about"
        structured_data={structured_data}
      />
      {/* Header */}
      <div className="bg-brand-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-brand-black mb-8">Tentang Kami</h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-brand-grey text-lg leading-relaxed mb-6">
              Graphmeg adalah perusahaan jasa desain grafis dan percetakan profesional yang berkomitmen untuk mewujudkan ide kreatif bisnis Anda. Dengan tagline "Make your ideas become true", kami hadir untuk membantu brand dan bisnis mengekspresikan identitas mereka melalui desain yang menarik dan berkualitas tinggi.
            </p>
            
            <h2 className="text-2xl font-semibold text-brand-black mt-8 mb-4">Visi Kami</h2>
            <p className="text-brand-grey leading-relaxed mb-6">
              Menjadi mitra terpercaya dalam membangun identitas visual yang kuat untuk setiap bisnis, dari startup hingga perusahaan besar, melalui solusi desain yang inovatif dan berkualitas tinggi.
            </p>
            
            <h2 className="text-2xl font-semibold text-brand-black mt-8 mb-4">Misi Kami</h2>
            <ul className="text-brand-grey leading-relaxed mb-6 list-disc list-inside space-y-2">
              <li>Memberikan solusi desain grafis yang kreatif dan profesional</li>
              <li>Menyediakan layanan percetakan berkualitas tinggi dengan teknologi terdepan</li>
              <li>Membantu klien membangun brand identity yang memorable dan impactful</li>
              <li>Memberikan pelayanan yang responsif dan hasil yang memuaskan</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-brand-black mt-8 mb-4">Layanan Kami</h2>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="border border-brand-border p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-brand-black mb-3">Jasa Desain Grafis</h3>
                <ul className="text-brand-grey space-y-1 text-sm">
                  <li>• Desain Logo Profesional</li>
                  <li>• Desain Poster & Banner</li>
                  <li>• Paket Branding Lengkap</li>
                  <li>• Desain Feed Instagram</li>
                  <li>• Desain Kemasan Produk</li>
                </ul>
              </div>
              <div className="border border-brand-border p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-brand-black mb-3">Jasa Percetakan</h3>
                <ul className="text-brand-grey space-y-1 text-sm">
                  <li>• Cetak Brosur & Flyer</li>
                  <li>• Cetak Banner Outdoor</li>
                  <li>• Cetak Kartu Nama Premium</li>
                  <li>• Cetak Stiker Custom</li>
                  <li>• Cetak Spanduk & X-Banner</li>
                </ul>
              </div>
            </div>
            
            <h2 className="text-2xl font-semibold text-brand-black mt-8 mb-4">Mengapa Memilih Graphmeg?</h2>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h4 className="font-semibold text-brand-black mb-2">Kualitas Terjamin</h4>
                <p className="text-brand-grey text-sm">Hasil desain dan cetakan berkualitas tinggi dengan standar profesional</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h4 className="font-semibold text-brand-black mb-2">Tepat Waktu</h4>
                <p className="text-brand-grey text-sm">Pengerjaan sesuai deadline dengan proses yang efisien dan terorganisir</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-6h11v6zm0-8H4V8h11v2z"/>
                  </svg>
                </div>
                <h4 className="font-semibold text-brand-black mb-2">Harga Kompetitif</h4>
                <p className="text-brand-grey text-sm">Paket layanan dengan harga terjangkau dan nilai terbaik untuk investasi Anda</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}