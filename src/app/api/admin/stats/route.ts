import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const [totalProducts] = await db.query('SELECT COUNT(*) as count FROM products') as any[];
        const [totalOrders] = await db.query('SELECT COUNT(*) as count FROM orders') as any[];
        const [totalRevenue] = await db.query('SELECT SUM(total_amount) as sum FROM orders WHERE status = "Delivered"') as any[];

        return NextResponse.json({
            totalProducts: totalProducts[0].count,
            totalOrders: totalOrders[0].count,
            totalRevenue: totalRevenue[0].sum || 0
        });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
    }
}
