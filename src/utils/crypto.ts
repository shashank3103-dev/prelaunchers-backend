import bcrypt from 'bcryptjs';
export async function hash(password: string, rounds = 10) { return bcrypt.hash(password, rounds); }
export async function compare(password: string, hash: string) { return bcrypt.compare(password, hash); }
