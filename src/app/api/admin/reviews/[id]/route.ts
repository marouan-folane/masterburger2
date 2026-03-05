import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { status } = await req.json();
        await db.query('UPDATE reviews SET status = ? WHERE id = ?', [status, id]);
        return NextResponse.json({ message: 'Review status updated' });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to update review status' }, { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await db.query('DELETE FROM reviews WHERE id = ?', [id]);
        return NextResponse.json({ message: 'Review deleted successfully' });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to delete review' }, { status: 500 });
    }
}
