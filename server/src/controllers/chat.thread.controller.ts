
import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { getIO } from '../lib/socket';
import ogs from 'open-graph-scraper';

export const searchUsers = async (req: Request, res: Response) => {
    const { q } = req.query;

    if (!q || typeof q !== 'string') return res.json({ users: [] });
    if (!req.user || !req.user.id) return res.status(401).json({ message: 'Unauthorized' });

    try {
        const users = await prisma.user.findMany({
            where: {
                full_name: {
                    contains: q,
                },
                NOT: { id: req.user.id }
            },
            select: {
                id: true,
                full_name: true,
                avatar: true
            },
            take: 10
        });

        res.json({ users });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Something went wrong' });
    }
}

export const addUser = async (req: Request, res: Response) => {
    const { user_id, room_id } = req.body;

    try {
        const member = await prisma.chatMember.create({
            data: {
                user_id,
                room_id,
                role: 'MEMBER'
            }
        });

        getIO().to(room_id).emit('user_added', member);
        res.json({ member });
    } catch (err) {
        console.error(err);
    }
}

export const getGroupsWithMembers = async (req: Request, res: Response) => {

    if (!req.user || !req.user.id) return res.status(401).json({ message: 'Unauthorized' });

    try {
        const groups = await prisma.chatThread.findMany({
            where: {
                members: {
                    some: {
                        user_id: req.user.id
                    }
                }
            },
            orderBy: { created_at: "desc" },
            select: {
                id: true,
                name: true,
                type: true,
                avatar: true,
                members: {
                    select: {
                        role: true,
                        user: {
                            select: {
                                id: true,
                                avatar: true,
                                full_name: true,
                            }
                        }
                    }

                },
                messages: { 
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                    select: {
                        id: true,
                        body: true,
                        createdAt: true,
                        sender: {
                            select: { full_name: true }
                        }
                    }
                }
            }
        })

        res.json(groups);
    } catch (err) {
        console.error('error: ', err);
    }
}

export const createGroup = async (req: Request, res: Response) => {
    const { name, type } = req.body;

    if (!name) return res.status(400).json({ message: 'Name required' });
    if (!req.user || !req.user.id) return res.status(401).json({ message: 'Unauthorized' });

    try {

        const chatThread = await prisma.chatThread.create({
            data: { name, type }
        });

        await prisma.chatMember.create({
            data: {
                user_id: String(req.user.id),
                room_id: chatThread.id,
                role: 'ADMIN'
            }
        });

        res.status(201).json(chatThread);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

export const getLinkPreview = async (req: Request, res: Response) => {
    const { url } = req.query;

    if (!url || typeof url !== 'string') return res.status(400).json({ message: 'URL required' });

    try {
        const { result } = await ogs({ url });

        res.json({
            title: result.ogTitle ?? '',
            description: result.ogDescription ?? '',
            image: result.ogImage?.[0]?.url ?? null,
            url
        });
    } catch {
        res.status(400).json({ message: 'Could not fetch preview' });
    }
};

export const getMessageWithSender = async (req: Request, res: Response) => {

    const { room_id } = req.params;

    try {
        const message = await prisma.chatMessage.findMany({
            where: { room_id: String(room_id) },
            orderBy: { createdAt: "asc" },
            select: {
                id: true,
                body: true,
                type: true,
                createdAt: true,
                sender: {
                    select: {
                        id: true,
                        avatar: true,
                        full_name: true,
                    }
                }
            }
        })

        res.json(message);
    } catch (err) {
        console.error('error: ', err);
    }
}

export const createMessage = async (req: Request, res: Response) => {
    const { message, room_id } = req.body;

    if (!message) res.json({ message: "message required" });
    if (!req.user || !req.user.id) return res.status(401).json({ message: 'Unauthorized' });

    try {

        const chatMessage = await prisma.chatMessage.create({
            data: {
                body: message,
                type: 'TEXT',
                room_id,
                sender_id: req.user.id
            },
            select: {
                id: true,
                body: true,
                createdAt: true,
                sender: {
                    select: { id: true, full_name: true, avatar: true }
                }
            }
        });

        getIO().to(room_id).emit('new_message', chatMessage);
        res.json({ chatMessage });

    } catch (err) {

    }
}