import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const [rows] = await db.query('SELECT * FROM products WHERE is_new = 1 OR is_popular = 1') as any[];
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
        return NextResponse.json({ error: 'Failed to fetch featured products' }, { status: 500 });
    }
}
