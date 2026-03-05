import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function POST(req: Request) {
    try {
        const { customer_name, phone, order_type, items, total_amount, payment_method } = await req.json();
        const order_number = '#ORD-' + Math.floor(1000 + Math.random() * 9000);

        // Start transaction manually if needed, but for simplicity:
        const [orderResult] = await db.query(
            'INSERT INTO orders (order_number, customer_name, phone, order_type, total_amount, status, payment_method) VALUES (?, ?, ?, ?, ?, "Preparing", ?)',
            [order_number, customer_name, phone || null, order_type || 'Emporter', total_amount, payment_method || 'Cash']
        ) as any;

        const orderId = orderResult.insertId;

        // Insert items
        for (const item of items) {
            await db.query(
                'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, item.id, item.quantity || 1, item.price]
            );
        }

        return NextResponse.json({
            message: 'Order placed successfully',
            orderId,
            orderNumber: order_number
        }, { status: 201 });

    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to place order' }, { status: 500 });
    }
}
