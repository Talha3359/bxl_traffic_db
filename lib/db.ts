import Database from 'better-sqlite3';
import path from 'path';

// Initialize SQLite database
const dbPath = path.join(process.cwd(), 'users.db');
const db = new Database(dbPath);

// Create users table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export interface User {
    id: number;
    email: string;
    password: string;
    name: string;
    created_at: string;
}

export interface UserWithoutPassword {
    id: number;
    email: string;
    name: string;
    created_at: string;
}

// Get user by email
export function getUserByEmail(email: string): User | undefined {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email) as User | undefined;
}

// Create new user
export function createUser(email: string, hashedPassword: string, name: string): User {
    const stmt = db.prepare('INSERT INTO users (email, password, name) VALUES (?, ?, ?)');
    const result = stmt.run(email, hashedPassword, name);

    const newUser = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid) as User;
    return newUser;
}

// Get user by ID
export function getUserById(id: number): User | undefined {
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
    return stmt.get(id) as User | undefined;
}

// Get all users
export function getAllUsers(): UserWithoutPassword[] {
    const stmt = db.prepare('SELECT id, email, name, created_at FROM users ORDER BY created_at DESC');
    return stmt.all() as UserWithoutPassword[];
}

// Remove password from user object
export function sanitizeUser(user: User): UserWithoutPassword {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
}

export default db;
