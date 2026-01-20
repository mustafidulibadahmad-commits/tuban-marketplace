import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/lib/types';
import db from '@/lib/db';

async function getProducts(): Promise<Product[]> {
  try {
    const products = db.prepare(`
      SELECT p.*, u.name as seller_name
      FROM products p
      LEFT JOIN users u ON p.seller_id = u.id
      WHERE p.status = 'active'
      ORDER BY p.created_at DESC
      LIMIT 8
    `).all() as Product[];
    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white py-20 mb-16 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              Selamat Datang di
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Tuban Marketplace
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-blue-100">
              Platform jual-beli produk lokal Kabupaten Tuban, Jawa Timur
              <br />
              <span className="text-lg">Dukung UMKM dan ekonomi lokal bersama kami!</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition-all font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105"
              >
                🛍️ Jelajahi Produk
              </Link>
              <Link
                href="/register"
                className="bg-blue-500/20 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-blue-500/30 transition-all font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105"
              >
                ✨ Daftar Sebagai Seller
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Features */}
        <section className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-blue-200">
            <div className="text-5xl mb-4">🛍️</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">Produk Lokal</h3>
            <p className="text-gray-600 leading-relaxed">
              Dukung UMKM dan produk lokal Kabupaten Tuban dengan membeli langsung dari produsen
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-green-200">
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">Pengiriman Mudah</h3>
            <p className="text-gray-600 leading-relaxed">
              Sistem pengiriman yang aman dan terpercaya dengan tracking real-time
            </p>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-orange-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-yellow-200">
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">Terpercaya</h3>
            <p className="text-gray-600 leading-relaxed">
              Sistem rating dan review untuk transparansi dan kepercayaan
            </p>
          </div>
        </section>

        {/* Featured Products */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">Produk Terbaru</h2>
              <p className="text-gray-600">Temukan produk lokal terbaik dari Kabupaten Tuban</p>
            </div>
            <Link 
              href="/products" 
              className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2 group"
            >
              Lihat Semua
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300">
              <div className="text-6xl mb-4">📦</div>
              <p className="text-gray-600 text-lg mb-2">Belum ada produk tersedia</p>
              <p className="text-gray-500 mb-6">Jadilah yang pertama menambahkan produk!</p>
              <Link
                href="/register"
                className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-semibold"
              >
                Daftar Sebagai Seller
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
