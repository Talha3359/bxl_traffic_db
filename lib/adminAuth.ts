import { SignJWT, jwtVerify } from 'jose';

// Admin credentials are provided via environment variables
const ADMIN_EMAIL = process.env.ADMIN_EMAIL as string;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD as string;

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in environment variables');
}

const ADMIN_JWT_SECRET_ENV = process.env.ADMIN_JWT_SECRET;
if (!ADMIN_JWT_SECRET_ENV) {
    throw new Error('ADMIN_JWT_SECRET must be set in environment variables');
}
const ADMIN_JWT_SECRET = new TextEncoder().encode(ADMIN_JWT_SECRET_ENV);

// Verify admin credentials
export function verifyAdminCredentials(email: string, password: string): boolean {
    return email === ADMIN_EMAIL && password === ADMIN_PASSWORD;
}

// Generate admin JWT token
export async function generateAdminToken(): Promise<string> {
    const token = await new SignJWT({ role: 'admin', email: ADMIN_EMAIL })
        .setProtectedHeader({ alg: 'HS256' })
        .setExpirationTime('24h')
        .setIssuedAt()
        .sign(ADMIN_JWT_SECRET);

    return token;
}

// Verify admin JWT token
export async function verifyAdminToken(token: string): Promise<{ role: string; email: string } | null> {
    try {
        const { payload } = await jwtVerify(token, ADMIN_JWT_SECRET);

        // Verify it's an admin token
        if (payload.role === 'admin') {
            return payload as { role: string; email: string };
        }

        return null;
    } catch (error) {
        return null;
    }
}

// Get admin info
export function getAdminInfo() {
    return {
        email: ADMIN_EMAIL,
        role: 'admin',
    };
}
