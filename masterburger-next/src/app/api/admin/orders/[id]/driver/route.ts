import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { driverId } = await req.json();
        await db.query(
            'UPDATE orders SET driver_id = ? WHERE id = ?',
            [driverId, id]
        );
        return NextResponse.json({ message: 'Driver assigned successfully' });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to assign driver' }, { status: 500 });
    }
}
