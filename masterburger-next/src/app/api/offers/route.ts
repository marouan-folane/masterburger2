import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const [rows] = await db.query('SELECT * FROM offers WHERE is_active = TRUE ORDER BY created_at DESC');
        return NextResponse.json(rows);
    } catch (err) {
        console.error('Failed to fetch offers:', err);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
