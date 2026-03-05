import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { title, price, description, category, image, isNew, isPopular } = await req.json();
        await db.query(
            'UPDATE products SET title = ?, price = ?, description = ?, category_name = ?, image_url = ?, is_new = ?, is_popular = ? WHERE id = ?',
            [title, price, description, category, image, isNew ? 1 : 0, isPopular ? 1 : 0, id]
        );
        return NextResponse.json({ message: 'Product updated successfully' });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await db.query('DELETE FROM products WHERE id = ?', [id]);
        return NextResponse.json({ message: 'Product deleted successfully' });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
    }
}
