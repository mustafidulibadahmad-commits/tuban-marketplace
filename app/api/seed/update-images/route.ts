import { NextResponse } from 'next/server';
import db from '@/lib/db';

// Update image URLs for existing products
const productImages: Record<string, string> = {
  'Batik Tuban Khas': 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&h=600&fit=crop&q=80',
  'Kerajinan Anyaman Bambu': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=600&fit=crop&q=80',
  'Ikan Asin Khas Tuban': 'https://images.unsplash.com/photo-1604977049385-b65954c0b8a0?w=600&h=600&fit=crop&q=80',
  'Jagung Rebus Organik': 'https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=600&h=600&fit=crop&q=80',
  'Kerupuk Udang Khas Tuban': 'https://images.unsplash.com/photo-1615367423057-4f99667440f0?w=600&h=600&fit=crop&q=80',
  'Gerabah Tradisional': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop&q=80',
  'Madu Hutan Tuban': 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&h=600&fit=crop&q=80',
  'Kacang Tanah Rebus': 'https://images.unsplash.com/photo-1599599810769-92c2c6e8694e?w=600&h=600&fit=crop&q=80',
  'Ikan Segar Laut Tuban': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=600&fit=crop&q=80',
  'Kripik Singkong Balado': 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=600&fit=crop&q=80',
  'Tas Anyaman Rotan': 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop&q=80',
  'Batik Cap Motif Bunga': 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&h=600&fit=crop&q=80',
};

export async function POST() {
  try {
    const updateProduct = db.prepare(`
      UPDATE products
      SET image_url = ?
      WHERE name = ?
    `);

    let updated = 0;
    for (const [name, imageUrl] of Object.entries(productImages)) {
      const result = updateProduct.run(imageUrl, name);
      if (result.changes > 0) {
        updated++;
      }
    }

    return NextResponse.json({
      message: `Updated ${updated} product images`,
      updated,
    });
  } catch (error) {
    console.error('Update images error:', error);
    return NextResponse.json(
      { error: 'Failed to update images', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
