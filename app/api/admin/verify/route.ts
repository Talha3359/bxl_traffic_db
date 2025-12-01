import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/adminAuth';

export async function GET(request: NextRequest) {
    try {
        // Get token from cookie
        const token = request.cookies.get('admin-token')?.value;

        if (!token) {
            return NextResponse.json(
                { isAdmin: false },
                { status: 200 }
            );
        }

        // Verify token
        const payload = await verifyAdminToken(token);
        if (!payload) {
            return NextResponse.json(
                { isAdmin: false },
                { status: 200 }
            );
        }

        return NextResponse.json(
            {
                isAdmin: true,
                admin: { email: payload.email, role: payload.role }
            },
            { status: 200 }
        );
    } catch (error) {
        console.error('Admin verify error:', error);
        return NextResponse.json(
            { isAdmin: false },
            { status: 200 }
        );
    }
}
