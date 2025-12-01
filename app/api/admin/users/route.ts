import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/adminAuth';
import { getAllUsers } from '@/lib/db';

export async function GET(request: NextRequest) {
    try {
        // Get token from cookie
        const token = request.cookies.get('admin-token')?.value;

        if (!token) {
            return NextResponse.json(
                { error: 'Unauthorized - Admin access required' },
                { status: 401 }
            );
        }

        // Verify admin token
        const payload = await verifyAdminToken(token);
        if (!payload) {
            return NextResponse.json(
                { error: 'Unauthorized - Invalid admin token' },
                { status: 401 }
            );
        }

        // Get all users from database
        const users = getAllUsers();

        return NextResponse.json(
            { users },
            { status: 200 }
        );
    } catch (error) {
        console.error('Get users error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch users' },
            { status: 500 }
        );
    }
}
