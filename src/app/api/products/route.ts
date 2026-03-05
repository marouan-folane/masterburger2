import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const [rows] = await db.query('SELECT * FROM products ORDER BY created_at DESC') as any[];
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
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}
