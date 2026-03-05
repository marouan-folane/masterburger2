import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(
    req: Request,
    { params }: { params: Promise<{ category: string }> }
) {
    try {
        const { category } = await params;
        const [rows] = await db.query(
            'SELECT * FROM products WHERE category_name = ? ORDER BY created_at DESC',
            [category]
        ) as any[];

        const mappedRows = rows.map((row: any) => ({
            ...row,
            category: row.category_name,
            image: row.image_url,
            isNew: !!row.is_new,
            isPopular: !!row.is_popular
        }));

        return NextResponse.json(mappedRows);
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to fetch products by category' }, { status: 500 });
    }
}
