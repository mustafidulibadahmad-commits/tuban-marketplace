'use client';

import Link from 'next/link';
import { Product } from '@/lib/types';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleQuickAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setAddingToCart(true);
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: product.id,
          quantity: 1,
        }),
      });

      if (res.ok) {
        // Show success notification
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in';
        notification.textContent = '✓ Ditambahkan ke keranjang!';
        document.body.appendChild(notification);
        setTimeout(() => {
          notification.remove();
        }, 2000);
        router.refresh();
      } else {
        const data = await res.json();
        if (data.error?.includes('Unauthorized')) {
          router.push('/login');
        }
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setAddingToCart(false);
    }
  };

  // Check if product is new (created within last 7 days)
  const isNew = product.created_at && 
    (new Date().getTime() - new Date(product.created_at).getTime()) < 7 * 24 * 60 * 60 * 1000;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group relative">
        <Link href={`/products/${product.id}`}>
          <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden relative cursor-pointer">
            {product.image_url && !imageError ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={() => setImageError(true)}
                loading="lazy"
              />
            ) : (
              <div className="text-gray-400 text-6xl group-hover:scale-110 transition-transform">
                {product.category === 'Batik' && '🎨'}
                {product.category === 'Kerajinan' && '🛠️'}
                {product.category === 'Perikanan' && '🐟'}
                {product.category === 'Pertanian' && '🌾'}
                {product.category === 'Makanan' && '🍪'}
                {!['Batik', 'Kerajinan', 'Perikanan', 'Pertanian', 'Makanan'].includes(product.category || '') && '📦'}
              </div>
            )}
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">Habis</span>
              </div>
            )}
            {isNew && (
              <div className="absolute top-2 left-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                ✨ Baru
              </div>
            )}
          </div>
        </Link>
        <div className="p-5">
          {product.category && (
            <span className="inline-block mb-2 px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-xs font-semibold rounded-full">
              {product.category}
            </span>
          )}
          <Link href={`/products/${product.id}`}>
            <h3 className="font-bold text-lg mb-2 line-clamp-2 text-gray-800 group-hover:text-blue-600 transition-colors cursor-pointer">
              {product.name}
            </h3>
          </Link>
          {product.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
          )}
          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {formatPrice(product.price)}
            </span>
            {product.stock > 0 ? (
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                ✓ Stok: {product.stock}
              </span>
            ) : null}
          </div>
          {product.seller_name && (
            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {product.seller_name.charAt(0).toUpperCase()}
              </div>
              <p className="text-gray-500 text-xs">Oleh: {product.seller_name}</p>
            </div>
          )}
          
          {/* Quick Add to Cart Button */}
          {product.stock > 0 && (
            <button
              onClick={handleQuickAdd}
              disabled={addingToCart}
              className="w-full mt-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-semibold text-sm shadow-md hover:shadow-lg transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {addingToCart ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Menambahkan...
                </>
              ) : (
                <>
                  🛒 Tambah ke Keranjang
                </>
              )}
            </button>
          )}
        </div>
    </div>
  );
}
