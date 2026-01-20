'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/lib/types';

export default function RelatedProducts() {
  const params = useParams();
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchRelatedProducts();
  }, [params.id]);

  const fetchRelatedProducts = async () => {
    try {
      const res = await fetch(`/api/products/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        const currentProduct = data.product;
        
        // Fetch products from same category
        const productsRes = await fetch(`/api/products?category=${currentProduct.category}&status=active`);
        if (productsRes.ok) {
          const productsData = await productsRes.json();
          // Filter out current product and limit to 4
          const related = productsData.products
            .filter((p: Product) => p.id !== currentProduct.id)
            .slice(0, 4);
          setRelatedProducts(related);
        }
      }
    } catch (error) {
      console.error('Error fetching related products:', error);
    }
  };

  if (relatedProducts.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Produk Terkait</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
