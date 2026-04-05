import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import * as argon2 from 'argon2';
import jwt from 'jsonwebtoken';

export const authCheck = async (req: Request, res: Response) => {
    const token = req.cookies.c_user;

    if (!token) return res.status(401).json({ message: 'Not authenticated' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
        const user = await prisma.user.findUnique({
            where: {
                id: decoded.id 
            },
            select: {
                id: true,
                full_name: true,
                email: true,
                role: true,
                avatar: true
            }
        });
        res.json({ user });
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
}

export const loginUser = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user) return res.status(401).json({ message: 'Invalid email or password' });

        const isMatch = await argon2.verify(user.password, password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid email or password' });

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET!,
            { expiresIn: '7d' }
        );

        res.cookie('c_user', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: '/'
        });

        res.json({
            message: 'Logged in successfully',
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role,
                avatar: user.avatar
            }
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const signupUser = async (req: Request, res: Response) => {
    const { full_name, email, password } = req.body;

    try {

        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) return res.status(409).json({ message: 'Email already in use' });

        const hashed = await argon2.hash(password);

        const user = await prisma.user.create({
            data: { full_name, email, password: hashed },
        });

        res.status(201).json({
            message: 'Account created successfully',
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role,
            }
        });

    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const logoutUser = (req: Request, res: Response) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
        });

        return res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
        return res.status(500).json({ message: 'Error logging out' });
    }
};
