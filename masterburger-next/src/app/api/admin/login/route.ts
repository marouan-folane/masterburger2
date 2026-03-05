import { NextResponse } from 'next/server';
import db from '@/lib/db';
import bcrypt from 'bcryptjs';
import { SignJWT } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
    process.env.JWT_SECRET || 'master-burger-super-secret-key-2026'
);

export async function POST(req: Request) {
    try {
        const { username, password } = await req.json();

        const [rows] = await db.query('SELECT * FROM admins WHERE username = ?', [username]) as any[];

        if (rows.length === 0) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        const admin = rows[0];
        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        // Create JWT
        const token = await new SignJWT({ id: admin.id, username: admin.username, role: admin.role })
            .setProtectedHeader({ alg: 'HS256' })
            .setIssuedAt()
            .setExpirationTime('1d')
            .sign(JWT_SECRET);

        const response = NextResponse.json({
            success: true,
            message: 'Login successful'
        });

        // Set secure, http-only cookie
        response.cookies.set('admin_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 86400, // 1 day
            path: '/',
        });

        return response;

    } catch (err) {
        console.error('Login error:', err);
        return NextResponse.json({ error: 'Server error during login' }, { status: 500 });
    }
}
