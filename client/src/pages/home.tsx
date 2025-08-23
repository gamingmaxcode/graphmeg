import Header from "@/components/header";
import Hero from "@/components/hero";
import FlashSale from "@/components/flash-sale";
import ProductGrid from "@/components/product-grid";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <Header />
      <Hero />
      <FlashSale />
      <ProductGrid />
      <Footer />
    </div>
  );
}
