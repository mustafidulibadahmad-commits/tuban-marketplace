'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Product } from '@/lib/types';
import ProductCard from '@/components/ProductCard';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [user, setUser] = useState<any>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    fetchProduct();
    fetchUser();
  }, [params.id]);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`/api/products/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setProduct(data.product);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUser = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      }
    } catch (error) {
      // User not logged in
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: product?.id,
          quantity,
        }),
      });

      if (res.ok) {
        alert('Produk ditambahkan ke keranjang!');
        router.push('/cart');
      } else {
        const data = await res.json();
        alert(data.error || 'Gagal menambahkan ke keranjang');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Terjadi kesalahan');
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center">Memuat...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-red-600">Produk tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl aspect-square flex items-center justify-center overflow-hidden shadow-lg">
          {product.image_url && !imageError ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover rounded-xl"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="text-gray-400 text-8xl">
              {product.category === 'Batik' && '🎨'}
              {product.category === 'Kerajinan' && '🛠️'}
              {product.category === 'Perikanan' && '🐟'}
              {product.category === 'Pertanian' && '🌾'}
              {product.category === 'Makanan' && '🍪'}
              {!['Batik', 'Kerajinan', 'Perikanan', 'Pertanian', 'Makanan'].includes(product.category || '') && '📦'}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
          
          {product.category && (
            <span className="inline-block mb-4 px-3 py-1 bg-blue-100 text-blue-800 rounded">
              {product.category}
            </span>
          )}

          <div className="text-4xl font-bold text-blue-600 mb-6">
            {formatPrice(product.price)}
          </div>

          {product.description && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2">Deskripsi</h2>
              <p className="text-gray-600 whitespace-pre-line">{product.description}</p>
            </div>
          )}

          <div className="mb-6">
            <p className="text-gray-600 mb-2">
              <strong>Stok:</strong>{' '}
              {product.stock > 0 ? (
                <span className="text-green-600">{product.stock} tersedia</span>
              ) : (
                <span className="text-red-600">Habis</span>
              )}
            </p>
            {product.seller_name && (
              <p className="text-gray-600">
                <strong>Penjual:</strong> {product.seller_name}
              </p>
            )}
          </div>

          {product.stock > 0 && (
            <div className="mb-6">
              <label className="block mb-2 font-semibold">Jumlah:</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                  className="w-20 text-center border border-gray-300 rounded py-2"
                  min="1"
                  max={product.stock}
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            {product.stock > 0 ? (
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Tambah ke Keranjang
              </button>
            ) : (
              <button
                disabled
                className="flex-1 bg-gray-400 text-white px-6 py-3 rounded-lg cursor-not-allowed"
              >
                Stok Habis
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <RelatedProductsSection productId={product.id} category={product.category} />
    </div>
  );
}

// Related Products Component
function RelatedProductsSection({ productId, category }: { productId: number; category?: string }) {
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRelatedProducts();
  }, [productId, category]);

  const fetchRelatedProducts = async () => {
    try {
      const params = new URLSearchParams();
      params.append('status', 'active');
      if (category) params.append('category', category);

      const res = await fetch(`/api/products?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        const related = data.products
          .filter((p: Product) => p.id !== productId)
          .slice(0, 4);
        setRelatedProducts(related);
      }
    } catch (error) {
      console.error('Error fetching related products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || relatedProducts.length === 0) return null;

  return (
    <section className="mt-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Produk Terkait</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
