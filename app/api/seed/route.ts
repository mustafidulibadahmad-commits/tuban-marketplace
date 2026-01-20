import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { hashPassword } from '@/lib/auth';

export async function POST() {
  try {
    // Check if already seeded
    const existingProducts = db.prepare('SELECT COUNT(*) as count FROM products').get() as any;
    if (existingProducts.count > 0) {
      return NextResponse.json(
        { message: 'Database already has products. Skipping seed.' },
        { status: 200 }
      );
    }

    // Create sample seller user
    const sellerPassword = hashPassword('seller123');
    let sellerId: number;

    const existingSeller = db.prepare('SELECT id FROM users WHERE email = ?').get('seller@tubanmarketplace.com') as any;
    if (existingSeller) {
      sellerId = existingSeller.id;
    } else {
      const sellerResult = db.prepare(`
        INSERT INTO users (name, email, password, phone, address, role)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(
        'UMKM Tuban',
        'seller@tubanmarketplace.com',
        sellerPassword,
        '081234567890',
        'Kabupaten Tuban, Jawa Timur',
        'seller'
      );
      sellerId = sellerResult.lastInsertRowid as number;
    }

    // Sample products from Tuban with proper image URLs
    const products = [
      {
        name: 'Batik Tuban Khas',
        description: 'Batik khas Kabupaten Tuban dengan motif tradisional yang unik. Dibuat dengan teknik tulis dan cap, menggunakan bahan katun berkualitas tinggi. Cocok untuk acara formal maupun casual.',
        price: 250000,
        stock: 15,
        category: 'Batik',
        image_url: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Kerajinan Anyaman Bambu',
        description: 'Kerajinan anyaman bambu tradisional Tuban. Produk handmade dengan kualitas tinggi, cocok untuk dekorasi rumah atau sebagai souvenir. Tersedia berbagai ukuran dan bentuk.',
        price: 75000,
        stock: 25,
        category: 'Kerajinan',
        image_url: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Ikan Asin Khas Tuban',
        description: 'Ikan asin segar hasil tangkapan nelayan lokal Tuban. Diolah dengan cara tradisional, tanpa bahan pengawet. Rasa gurih dan lezat, cocok untuk lauk sehari-hari.',
        price: 35000,
        stock: 50,
        category: 'Perikanan',
        image_url: 'https://images.unsplash.com/photo-1604977049385-b65954c0b8a0?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Jagung Rebus Organik',
        description: 'Jagung manis organik hasil panen petani lokal Tuban. Segar, manis, dan bebas pestisida. Cocok untuk camilan sehat atau lauk pendamping.',
        price: 15000,
        stock: 30,
        category: 'Pertanian',
        image_url: 'https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Kerupuk Udang Khas Tuban',
        description: 'Kerupuk udang khas Tuban dengan rasa gurih dan renyah. Dibuat dari udang segar pilihan dan tepung berkualitas. Cocok untuk camilan atau pelengkap makanan.',
        price: 20000,
        stock: 40,
        category: 'Makanan',
        image_url: 'https://images.unsplash.com/photo-1615367423057-4f99667440f0?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Gerabah Tradisional',
        description: 'Gerabah tradisional Tuban dengan motif khas. Produk kerajinan tangan yang unik, cocok untuk dekorasi atau sebagai wadah. Tersedia berbagai ukuran dan bentuk.',
        price: 120000,
        stock: 10,
        category: 'Kerajinan',
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Madu Hutan Tuban',
        description: 'Madu hutan asli dari hutan sekitar Tuban. Murni tanpa campuran, kaya akan nutrisi dan manfaat kesehatan. Dikemas dalam botol kaca berkualitas.',
        price: 150000,
        stock: 20,
        category: 'Pertanian',
        image_url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Kacang Tanah Rebus',
        description: 'Kacang tanah rebus organik dari petani lokal Tuban. Segar, renyah, dan kaya protein. Cocok untuk camilan sehat atau bahan masakan.',
        price: 18000,
        stock: 35,
        category: 'Pertanian',
        image_url: 'https://images.unsplash.com/photo-1599599810769-92c2c6e8694e?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Ikan Segar Laut Tuban',
        description: 'Ikan segar hasil tangkapan nelayan lokal Tuban. Dijual dalam kondisi segar, cocok untuk berbagai olahan masakan. Tersedia berbagai jenis ikan.',
        price: 45000,
        stock: 20,
        category: 'Perikanan',
        image_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Kripik Singkong Balado',
        description: 'Kripik singkong balado khas Tuban dengan rasa pedas manis. Dibuat dari singkong pilihan dan bumbu rahasia. Renyah dan nikmat sebagai camilan.',
        price: 22000,
        stock: 45,
        category: 'Makanan',
        image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Tas Anyaman Rotan',
        description: 'Tas anyaman rotan tradisional Tuban. Handmade dengan desain modern namun tetap mempertahankan nilai tradisional. Kuat dan tahan lama.',
        price: 95000,
        stock: 15,
        category: 'Kerajinan',
        image_url: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop&q=80',
      },
      {
        name: 'Batik Cap Motif Bunga',
        description: 'Batik cap dengan motif bunga khas Tuban. Warna cerah dan tahan luntur. Cocok untuk baju casual atau formal. Tersedia berbagai ukuran.',
        price: 180000,
        stock: 12,
        category: 'Batik',
        image_url: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&h=600&fit=crop&q=80',
      },
    ];

    // Insert products
    const insertProduct = db.prepare(`
      INSERT INTO products (seller_id, name, description, price, stock, category, image_url, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'active')
    `);

    const insertMany = db.transaction((products: any[]) => {
      for (const product of products) {
        insertProduct.run(
          sellerId,
          product.name,
          product.description,
          product.price,
          product.stock,
          product.category,
          product.image_url
        );
      }
    });

    insertMany(products);

    return NextResponse.json({
      message: 'Sample products seeded successfully!',
      productsCount: products.length,
      sellerEmail: 'seller@tubanmarketplace.com',
      sellerPassword: 'seller123',
    });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { error: 'Failed to seed database', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
