import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { status } = await req.json();
        await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
        return NextResponse.json({ message: 'Order status updated' });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to update order status' }, { status: 500 });
    }
}
