import { Button } from "@/components/ui/button";
import graphmegLogo from "@assets/GRAPHMEG_1755943427616.png";

export default function Hero() {
  const handleOrderNow = () => {
    const message = "Halo! Saya tertarik dengan layanan Graphmeg. Bisakah Anda memberikan informasi lebih detail?";
    const whatsappUrl = `https://wa.me/6281347777683?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleViewServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <section className="bg-brand-white py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-semibold text-brand-black mb-6 leading-tight">
              Make your ideas<br />become true
            </h2>
            <p className="text-lg text-brand-grey mb-8 leading-relaxed">
              Layanan desain grafis dan percetakan profesional untuk mewujudkan visi kreatif bisnis Anda. 
              Dari branding hingga material promosi berkualitas tinggi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleOrderNow}
                className="bg-brand-black text-brand-white px-8 py-3 hover:bg-gray-800 font-medium"
                data-testid="button-shop-now"
              >
                Pesan Sekarang
              </Button>
              <Button 
                onClick={handleViewServices}
                variant="outline"
                className="border-brand-border text-brand-text px-8 py-3 hover:bg-brand-bg font-medium"
                data-testid="button-view-catalog"
              >
                Lihat Layanan
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src={graphmegLogo}
              alt="GRAPHMEG - Make your ideas become true" 
              className="rounded-2xl shadow-lg w-full h-auto"
              data-testid="img-hero"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
