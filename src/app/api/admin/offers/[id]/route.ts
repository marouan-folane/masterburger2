import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const body = await req.json();
        const { title, subtitle, price, original_price, items, image_url, color, accent, bg, is_active } = body;

        await db.query(
            'UPDATE offers SET title=?, subtitle=?, price=?, original_price=?, items=?, image_url=?, color=?, accent=?, bg=?, is_active=? WHERE id=?',
            [title, subtitle, price, original_price, JSON.stringify(items), image_url, color, accent, bg, is_active, id]
        );

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('Failed to update offer:', err);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await db.query('DELETE FROM offers WHERE id = ?', [id]);
        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('Failed to delete offer:', err);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
