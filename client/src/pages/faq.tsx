import { useState } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import Footer from "@/components/footer";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Layanan apa saja yang tersedia di Graphmeg?",
    answer: "Kami menyediakan layanan desain grafis (logo, poster, branding, feed Instagram) dan percetakan (brosur, banner, kartu nama, stiker custom). Semua layanan dikerjakan dengan standar profesional dan kualitas tinggi."
  },
  {
    question: "Berapa lama waktu pengerjaan untuk desain logo?",
    answer: "Pengerjaan desain logo profesional membutuhkan waktu 3-5 hari kerja. Kami akan memberikan 3 konsep desain awal dan revisi unlimited hingga Anda puas dengan hasilnya."
  },
  {
    question: "Apakah bisa melihat contoh portfolio sebelum memesan?",
    answer: "Tentu! Anda bisa melihat portfolio terbaru kami di Instagram @graphmeg.co. Kami secara rutin mengupdate karya-karya terbaru untuk berbagai klien dari berbagai industri."
  },
  {
    question: "Bagaimana cara memesan layanan Graphmeg?",
    answer: "Ada 2 cara mudah: (1) Hubungi WhatsApp 081347777683 untuk konsultasi langsung, atau (2) Pesan melalui toko Shopee kami di shopee.co.id/graphmeg.co untuk kemudahan transaksi online."
  },
  {
    question: "Apakah ada paket bundling untuk beberapa layanan?",
    answer: "Ya! Kami menyediakan Paket Branding Lengkap yang mencakup desain logo, kartu nama, kop surat, dan brand guideline dengan harga spesial Rp 2.500.000. Lebih hemat dibanding pesan terpisah."
  },
  {
    question: "File apa saja yang akan diterima setelah desain selesai?",
    answer: "Anda akan menerima file dalam format AI, EPS, PDF, PNG, dan JPG dengan resolusi tinggi. Semua format siap untuk berbagai kebutuhan, baik untuk digital maupun cetak."
  },
  {
    question: "Apakah ada revisi untuk hasil desain?",
    answer: "Ya, kami memberikan revisi unlimited untuk memastikan hasil desain sesuai dengan ekspektasi Anda. Revisi bisa dilakukan selama proses pengerjaan berlangsung."
  },
  {
    question: "Berapa minimal order untuk layanan percetakan?",
    answer: "Minimal order berbeda untuk setiap produk: Brosur minimal 100 lembar, Banner per meter persegi, Kartu nama minimal 1 box (100 pcs), dan Stiker minimal 10 pcs. Semakin banyak order, harga per unit semakin ekonomis."
  },
  {
    question: "Apakah bisa cetak dengan bahan khusus?",
    answer: "Tentu! Kami menyediakan berbagai pilihan bahan premium seperti art paper, linen, vinyl waterproof untuk stiker, dan flexi premium untuk banner outdoor. Konsultasikan kebutuhan khusus Anda dengan tim kami."
  },
  {
    question: "Bagaimana sistem pembayaran dan apakah ada DP?",
    answer: "Pembayaran bisa melalui transfer bank atau melalui Shopee untuk kemudahan. Untuk proyek besar (>Rp 1.000.000), kami meminta DP 50% untuk memulai pengerjaan, sisanya dibayar saat selesai."
  },
  {
    question: "Apakah Graphmeg melayani klien dari luar kota?",
    answer: "Ya, kami melayani klien dari seluruh Indonesia. Untuk layanan desain, semua komunikasi dan pengiriman file bisa dilakukan online. Untuk percetakan, kami bekerja sama dengan jasa pengiriman terpercaya."
  },
  {
    question: "Bagaimana jika tidak puas dengan hasil akhir?",
    answer: "Kepuasan klien adalah prioritas kami. Jika belum puas, kami akan terus melakukan perbaikan hingga sesuai ekspektasi. Untuk kasus ekstrem yang tidak bisa diselesaikan, kami memberikan garansi uang kembali 100%."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-brand-white">
      {/* Header */}
      <div className="bg-brand-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-brand-black mb-8">Frequently Asked Questions (FAQ)</h1>
          <p className="text-brand-grey text-lg leading-relaxed mb-12">
            Temukan jawaban untuk pertanyaan yang sering diajukan tentang layanan desain grafis dan percetakan Graphmeg. Jika pertanyaan Anda belum terjawab, jangan ragu untuk menghubungi kami langsung.
          </p>
          
          {/* FAQ List */}
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="border border-brand-border rounded-lg overflow-hidden"
              >
                <button
                  className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors duration-200 flex justify-between items-center"
                  onClick={() => toggleFAQ(index)}
                  data-testid={`faq-question-${index}`}
                >
                  <span className="font-medium text-brand-black pr-4">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <ChevronUpIcon className="w-5 h-5 text-brand-grey flex-shrink-0" />
                  ) : (
                    <ChevronDownIcon className="w-5 h-5 text-brand-grey flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-brand-border">
                    <p 
                      className="text-brand-grey leading-relaxed"
                      data-testid={`faq-answer-${index}`}
                    >
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {/* Contact CTA */}
          <div className="mt-12 text-center p-8 bg-gray-50 rounded-lg">
            <h2 className="text-2xl font-semibold text-brand-black mb-4">
              Masih Ada Pertanyaan?
            </h2>
            <p className="text-brand-grey mb-6">
              Tim customer service kami siap membantu Anda dengan pertanyaan lebih spesifik tentang proyek desain dan percetakan Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/6281347777683"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-black text-brand-white rounded-lg hover:bg-gray-800 transition-colors"
                data-testid="link-whatsapp-cta"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Chat WhatsApp
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 border border-brand-border text-brand-black rounded-lg hover:bg-gray-50 transition-colors"
                data-testid="link-contact-page"
              >
                Form Kontak
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}