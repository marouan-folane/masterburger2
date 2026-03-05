import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const [rows] = await db.query('SELECT * FROM offers ORDER BY created_at DESC');
        return NextResponse.json(rows);
    } catch (err) {
        console.error('Failed to fetch admin offers:', err);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { title, subtitle, price, original_price, items, image_url, color, accent, bg } = body;

        const [result] = await db.query(
            'INSERT INTO offers (title, subtitle, price, original_price, items, image_url, color, accent, bg) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [title, subtitle, price, original_price, JSON.stringify(items), image_url, color, accent, bg]
        );

        return NextResponse.json({ success: true, id: (result as any).insertId });
    } catch (err) {
        console.error('Failed to create offer:', err);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
