import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

function getUserId(request: NextRequest): number | null {
  const token = request.cookies.get('token')?.value;
  if (!token) return null;

  try {
    const jwt = require('jsonwebtoken');
    const JWT_SECRET = process.env.JWT_SECRET || 'tuban-marketplace-secret-key-change-in-production';
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    return decoded.id;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = getUserId(request);
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const cartItems = db.prepare(`
      SELECT c.*, p.name, p.price, p.image_url, p.stock, p.seller_id, u.name as seller_name
      FROM cart c
      JOIN products p ON c.product_id = p.id
      LEFT JOIN users u ON p.seller_id = u.id
      WHERE c.user_id = ?
      ORDER BY c.created_at DESC
    `).all(userId) as any[];

    return NextResponse.json({ cart: cartItems });
  } catch (error) {
    console.error('Get cart error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = getUserId(request);
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { product_id, quantity } = body;

    if (!product_id || !quantity) {
      return NextResponse.json(
        { error: 'Product ID and quantity are required' },
        { status: 400 }
      );
    }

    // Check if product exists and has stock
    const product = db.prepare('SELECT * FROM products WHERE id = ? AND status = ?').get(product_id, 'active') as any;
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found or not available' },
        { status: 404 }
      );
    }

    if (product.stock < quantity) {
      return NextResponse.json(
        { error: 'Insufficient stock' },
        { status: 400 }
      );
    }

    // Check if item already in cart
    const existing = db.prepare('SELECT * FROM cart WHERE user_id = ? AND product_id = ?').get(userId, product_id) as any;
    
    if (existing) {
      // Update quantity
      db.prepare('UPDATE cart SET quantity = ? WHERE id = ?').run(existing.quantity + quantity, existing.id);
    } else {
      // Add new item
      db.prepare('INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)').run(userId, product_id, quantity);
    }

    return NextResponse.json({ message: 'Item added to cart' }, { status: 201 });
  } catch (error) {
    console.error('Add to cart error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const userId = getUserId(request);
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const cartId = searchParams.get('id');

    if (!cartId) {
      return NextResponse.json(
        { error: 'Cart ID is required' },
        { status: 400 }
      );
    }

    // Verify cart item belongs to user
    const cartItem = db.prepare('SELECT * FROM cart WHERE id = ? AND user_id = ?').get(cartId, userId) as any;
    if (!cartItem) {
      return NextResponse.json(
        { error: 'Cart item not found' },
        { status: 404 }
      );
    }

    db.prepare('DELETE FROM cart WHERE id = ?').run(cartId);

    return NextResponse.json({ message: 'Item removed from cart' });
  } catch (error) {
    console.error('Remove from cart error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
