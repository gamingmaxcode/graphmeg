import Footer from "@/components/footer";

export default function Shipping() {
  return (
    <div className="min-h-screen bg-brand-white">
      {/* Header */}
      <div className="bg-brand-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-brand-black mb-8">Info Pengiriman</h1>
          <p className="text-brand-grey text-lg leading-relaxed mb-12">
            Informasi lengkap mengenai proses pengiriman hasil desain dan produk percetakan dari Graphmeg. Kami berkomitmen memberikan layanan pengiriman yang cepat, aman, dan terpercaya.
          </p>
          
          {/* Delivery Methods */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="border border-brand-border p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-brand-black rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold text-brand-black">Pengiriman Digital</h2>
              </div>
              <p className="text-brand-grey mb-4">
                Untuk layanan desain grafis, hasil akhir akan dikirim melalui email atau cloud storage dalam format file yang telah disepakati.
              </p>
              <ul className="text-brand-grey space-y-2">
                <li>• Pengiriman instan setelah approval</li>
                <li>• Format: AI, EPS, PDF, PNG, JPG</li>
                <li>• Resolusi tinggi siap cetak</li>
                <li>• Link download berlaku 30 hari</li>
                <li>• Backup file tersimpan 1 tahun</li>
              </ul>
            </div>
            
            <div className="border border-brand-border p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-brand-black rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 7c0-1.1-.9-2-2-2h-3v2h3v2.65L13.52 14H10V9H6c-2.21 0-4 1.79-4 4s1.79 4 4 4h3.73l3.97-3.97c.31-.31.73-.5 1.17-.6.44-.1.91-.04 1.3.21L20 15.5V7z"/>
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold text-brand-black">Pengiriman Fisik</h2>
              </div>
              <p className="text-brand-grey mb-4">
                Untuk produk percetakan, kami menggunakan jasa kurir terpercaya untuk mengirim ke seluruh Indonesia.
              </p>
              <ul className="text-brand-grey space-y-2">
                <li>• JNE, J&T, SiCepat, AnterAja</li>
                <li>• Packaging aman anti rusak</li>
                <li>• Asuransi pengiriman tersedia</li>
                <li>• Tracking number disediakan</li>
                <li>• COD tersedia area tertentu</li>
              </ul>
            </div>
          </div>
          
          {/* Shipping Costs */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-brand-black mb-6">Biaya Pengiriman</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-brand-border">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-brand-border px-4 py-3 text-left font-semibold text-brand-black">Wilayah</th>
                    <th className="border border-brand-border px-4 py-3 text-left font-semibold text-brand-black">Reguler</th>
                    <th className="border border-brand-border px-4 py-3 text-left font-semibold text-brand-black">Express</th>
                    <th className="border border-brand-border px-4 py-3 text-left font-semibold text-brand-black">Estimasi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Jabodetabek</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 15.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 25.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">1-2 hari</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Jawa Barat</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 20.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 35.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">2-3 hari</td>
                  </tr>
                  <tr>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Jawa Tengah & Timur</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 25.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 45.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">3-4 hari</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Sumatera</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 35.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 55.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">4-6 hari</td>
                  </tr>
                  <tr>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Kalimantan</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 40.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 65.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">5-7 hari</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Sulawesi, Papua, NTT</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 50.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">Rp 75.000</td>
                    <td className="border border-brand-border px-4 py-3 text-brand-grey">6-10 hari</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-brand-grey mt-4">
              * Biaya pengiriman dapat berubah sesuai kebijakan kurir. Untuk berat di atas 2kg akan dikenakan biaya tambahan.
            </p>
          </div>
          
          {/* Free Shipping */}
          <div className="bg-gradient-to-r from-brand-black to-gray-800 text-brand-white p-8 rounded-lg mb-12">
            <h2 className="text-2xl font-semibold mb-4">Gratis Ongkir!</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">🚚 Gratis Ongkir Jabodetabek</h3>
                <p className="text-gray-300">Untuk pembelian minimal Rp 500.000</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">📦 Gratis Ongkir Seluruh Indonesia</h3>
                <p className="text-gray-300">Untuk pembelian minimal Rp 1.000.000</p>
              </div>
            </div>
          </div>
          
          {/* Shipping Process */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-brand-black mb-6">Proses Pengiriman</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-brand-white font-bold text-xl">1</span>
                </div>
                <h3 className="font-semibold text-brand-black mb-2">Konfirmasi Order</h3>
                <p className="text-brand-grey text-sm">Konfirmasi pembayaran dan detail pengiriman</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-brand-white font-bold text-xl">2</span>
                </div>
                <h3 className="font-semibold text-brand-black mb-2">Proses Produksi</h3>
                <p className="text-brand-grey text-sm">Pengerjaan sesuai spesifikasi dan quality check</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-brand-white font-bold text-xl">3</span>
                </div>
                <h3 className="font-semibold text-brand-black mb-2">Packing & Kirim</h3>
                <p className="text-brand-grey text-sm">Packaging aman dan kirim via kurir pilihan</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-brand-white font-bold text-xl">4</span>
                </div>
                <h3 className="font-semibold text-brand-black mb-2">Tracking</h3>
                <p className="text-brand-grey text-sm">Update status pengiriman hingga sampai tujuan</p>
              </div>
            </div>
          </div>
          
          {/* Terms & Conditions */}
          <div className="border border-brand-border p-6 rounded-lg">
            <h2 className="text-2xl font-semibold text-brand-black mb-4">Syarat & Ketentuan Pengiriman</h2>
            <ul className="text-brand-grey space-y-2">
              <li>• Pengiriman dilakukan setelah pembayaran lunas dan file/produk selesai</li>
              <li>• Estimasi waktu pengiriman tidak termasuk hari libur nasional</li>
              <li>• Graphmeg tidak bertanggung jawab atas keterlambatan dari pihak kurir</li>
              <li>• Untuk produk pecah belah tersedia tambahan bubble wrap (Rp 5.000)</li>
              <li>• Komplain pengiriman maksimal 2x24 jam setelah barang diterima</li>
              <li>• Alamat yang salah/tidak lengkap menjadi tanggung jawab pembeli</li>
              <li>• Untuk area terpencil akan ada biaya tambahan sesuai kebijakan kurir</li>
            </ul>
          </div>
          
          {/* Contact for Shipping */}
          <div className="mt-12 text-center p-8 bg-gray-50 rounded-lg">
            <h2 className="text-2xl font-semibold text-brand-black mb-4">
              Ada Pertanyaan Tentang Pengiriman?
            </h2>
            <p className="text-brand-grey mb-6">
              Tim customer service kami siap membantu dengan pertanyaan seputar pengiriman dan tracking order Anda.
            </p>
            <a
              href="https://wa.me/6281347777683"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-brand-black text-brand-white rounded-lg hover:bg-gray-800 transition-colors"
              data-testid="link-shipping-whatsapp"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              Tanya Pengiriman via WhatsApp
            </a>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}