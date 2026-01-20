export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-auto border-t border-gray-700">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🛒</span>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Tuban Marketplace
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Platform jual-beli produk lokal Kabupaten Tuban, Jawa Timur.
              Dukung UMKM dan ekonomi lokal bersama kami!
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Tautan Cepat</h4>
            <ul className="space-y-3">
              <li>
                <a href="/products" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span>→</span> Semua Produk
                </a>
              </li>
              <li>
                <a href="/register" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span>→</span> Daftar Sebagai Seller
                </a>
              </li>
              <li>
                <a href="/orders" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span>→</span> Pesanan Saya
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Kontak</h4>
            <div className="space-y-3 text-gray-400">
              <p className="flex items-center gap-2">
                <span>📍</span> Kabupaten Tuban, Jawa Timur
              </p>
              <p className="flex items-center gap-2">
                <span>📧</span> info@tubanmarketplace.com
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 <span className="text-blue-400 font-semibold">Tuban Marketplace</span>. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Dibuat dengan ❤️ untuk Kabupaten Tuban
          </p>
        </div>
      </div>
    </footer>
  );
}
