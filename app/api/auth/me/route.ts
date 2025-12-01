import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { getUserById, sanitizeUser } from '@/lib/db';

export async function GET(request: NextRequest) {
    try {
        // Get token from cookie
        const token = request.cookies.get('auth-token')?.value;

        if (!token) {
            return NextResponse.json(
                { user: null },
                { status: 200 }
            );
        }

        // Verify token
        const payload = await verifyToken(token);
        if (!payload) {
            return NextResponse.json(
                { user: null },
                { status: 200 }
            );
        }

        // Get user from database
        const user = getUserById(payload.userId);
        if (!user) {
            return NextResponse.json(
                { user: null },
                { status: 200 }
            );
        }

        return NextResponse.json(
            { user: sanitizeUser(user) },
            { status: 200 }
        );
    } catch (error) {
        console.error('Get user error:', error);
        return NextResponse.json(
            { user: null },
            { status: 200 }
        );
    }
}
