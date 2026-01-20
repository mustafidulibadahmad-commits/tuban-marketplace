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

    const orders = db.prepare(`
      SELECT * FROM orders
      WHERE user_id = ?
      ORDER BY created_at DESC
    `).all(userId) as any[];

    // Get order items for each order
    const ordersWithItems = orders.map(order => {
      const items = db.prepare(`
        SELECT oi.*, p.name, p.image_url, u.name as seller_name
        FROM order_items oi
        JOIN products p ON oi.product_id = p.id
        LEFT JOIN users u ON p.seller_id = u.id
        WHERE oi.order_id = ?
      `).all(order.id) as any[];
      return { ...order, items };
    });

    return NextResponse.json({ orders: ordersWithItems });
  } catch (error) {
    console.error('Get orders error:', error);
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
    const { shipping_address, phone, notes } = body;

    if (!shipping_address || !phone) {
      return NextResponse.json(
        { error: 'Shipping address and phone are required' },
        { status: 400 }
      );
    }

    // Get cart items
    const cartItems = db.prepare(`
      SELECT c.*, p.price, p.stock, p.name
      FROM cart c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = ?
    `).all(userId) as any[];

    if (cartItems.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      );
    }

    // Calculate total and validate stock
    let totalAmount = 0;
    for (const item of cartItems) {
      if (item.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${item.name}` },
          { status: 400 }
        );
      }
      totalAmount += item.price * item.quantity;
    }

    // Create order
    const orderResult = db.prepare(`
      INSERT INTO orders (user_id, total_amount, shipping_address, phone, notes)
      VALUES (?, ?, ?, ?, ?)
    `).run(userId, totalAmount, shipping_address, phone, notes || null);

    const orderId = orderResult.lastInsertRowid as number;

    // Create order items and update stock
    for (const item of cartItems) {
      db.prepare(`
        INSERT INTO order_items (order_id, product_id, quantity, price)
        VALUES (?, ?, ?, ?)
      `).run(orderId, item.product_id, item.quantity, item.price);

      // Update product stock
      db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?').run(item.quantity, item.product_id);
    }

    // Clear cart
    db.prepare('DELETE FROM cart WHERE user_id = ?').run(userId);

    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as any;
    const items = db.prepare(`
      SELECT oi.*, p.name, p.image_url
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `).all(orderId) as any[];

    return NextResponse.json({
      message: 'Order created successfully',
      order: { ...order, items },
    }, { status: 201 });
  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
