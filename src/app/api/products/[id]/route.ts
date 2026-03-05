import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]) as any[];

        if (rows.length === 0) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        const product = {
            ...rows[0],
            category: rows[0].category_name,
            image: rows[0].image_url,
            isNew: !!rows[0].is_new,
            isPopular: !!rows[0].is_popular
        };

        return NextResponse.json(product);
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
    }
}
