import { Button } from "@/components/ui/button";

export default function Hero() {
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
                className="bg-brand-black text-brand-white px-8 py-3 hover:bg-gray-800 font-medium"
                data-testid="button-shop-now"
              >
                Pesan Sekarang
              </Button>
              <Button 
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
              src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern minimalist workspace with laptop and accessories" 
              className="rounded-2xl shadow-lg w-full h-auto"
              data-testid="img-hero"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
