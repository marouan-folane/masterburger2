import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { name, phone, status } = await req.json();
        await db.query(
            'UPDATE drivers SET name = ?, phone = ?, status = ? WHERE id = ?',
            [name, phone, status, id]
        );
        return NextResponse.json({ message: 'Driver updated successfully' });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to update driver' }, { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await db.query('DELETE FROM drivers WHERE id = ?', [id]);
        return NextResponse.json({ message: 'Driver deleted successfully' });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to delete driver' }, { status: 500 });
    }
}
