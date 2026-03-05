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

export async function POST(req: Request) {
    try {
        const { id, title, price, description, category, image, isNew, isPopular } = await req.json();
        await db.query(
            'INSERT INTO products (id, title, price, description, category_name, image_url, is_new, is_popular) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [id, title, price, description, category, image, isNew ? 1 : 0, isPopular ? 1 : 0]
        );
        return NextResponse.json({ message: 'Product created successfully' }, { status: 201 });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
    }
}
