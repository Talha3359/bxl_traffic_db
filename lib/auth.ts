import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { createUser, getUserByEmail, sanitizeUser, type User, type UserWithoutPassword } from './db';

const JWT_SECRET_ENV = process.env.JWT_SECRET;
if (!JWT_SECRET_ENV) {
    throw new Error('JWT_SECRET must be set in environment variables');
}
const JWT_SECRET = new TextEncoder().encode(JWT_SECRET_ENV);

// Hash password
export async function hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
}

// Verify password
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
}

// Register new user
export async function registerUser(email: string, password: string, name: string): Promise<UserWithoutPassword> {
    // Check if user already exists
    const existingUser = getUserByEmail(email);
    if (existingUser) {
        throw new Error('User with this email already exists');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error('Invalid email format');
    }

    // Validate password strength (at least 8 characters)
    if (password.length < 8) {
        throw new Error('Password must be at least 8 characters long');
    }

    // Hash password and create user
    const hashedPassword = await hashPassword(password);
    const user = createUser(email, hashedPassword, name);

    return sanitizeUser(user);
}

// Login user
export async function loginUser(email: string, password: string): Promise<UserWithoutPassword> {
    // Get user by email
    const user = getUserByEmail(email);
    if (!user) {
        throw new Error('Invalid email or password');
    }

    // Verify password
    const isValid = await verifyPassword(password, user.password);
    if (!isValid) {
        throw new Error('Invalid email or password');
    }

    return sanitizeUser(user);
}

// Generate JWT token
export async function generateToken(user: UserWithoutPassword): Promise<string> {
    const token = await new SignJWT({ userId: user.id, email: user.email })
        .setProtectedHeader({ alg: 'HS256' })
        .setExpirationTime('7d')
        .setIssuedAt()
        .sign(JWT_SECRET);

    return token;
}

// Verify JWT token
export async function verifyToken(token: string): Promise<{ userId: number; email: string } | null> {
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload as { userId: number; email: string };
    } catch (error) {
        return null;
    }
}
