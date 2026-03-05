import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const [rows] = await db.query('SELECT * FROM drivers ORDER BY created_at DESC');
        return NextResponse.json(rows);
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to fetch drivers' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const { name, phone, status } = await req.json();
        await db.query(
            'INSERT INTO drivers (name, phone, status) VALUES (?, ?, ?)',
            [name, phone, status || 'Active']
        );
        return NextResponse.json({ message: 'Driver created successfully' }, { status: 201 });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to create driver' }, { status: 500 });
    }
}
