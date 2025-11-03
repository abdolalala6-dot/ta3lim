import express from 'express';
import { PrismaClient } from '@prisma/client';
import { AccessToken } from 'livekit-server-sdk';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get all live sessions
router.get('/', authenticate, async (req, res, next) => {
  try {
    const sessions = await prisma.liveSession.findMany({
      include: {
        course: true,
        enseignant: {
          select: { nom: true, prenom: true, photoUrl: true },
        },
      },
      orderBy: { scheduledAt: 'desc' },
    });

    res.json(sessions);
  } catch (error) {
    next(error);
  }
});

// Join live session
router.post('/:id/join', authenticate, async (req, res, next) => {
  try {
    const session = await prisma.liveSession.findUnique({
      where: { id: req.params.id },
    });

    if (!session) {
      return res.status(404).json({ message: 'Session introuvable' });
    }

    // Generate LiveKit token
    const at = new AccessToken(
      process.env.LIVEKIT_API_KEY,
      process.env.LIVEKIT_API_SECRET,
      {
        identity: req.user.id,
        name: req.user.nom,
      }
    );

    at.addGrant({
      roomJoin: true,
      room: session.roomName || session.id,
      canPublish: req.user.role === 'ENSEIGNANT',
      canSubscribe: true,
    });

    const token = at.toJwt();

    // Increment participants
    await prisma.liveSession.update({
      where: { id: req.params.id },
      data: { participants: { increment: 1 } },
    });

    res.json({
      session,
      token,
      serverUrl: process.env.LIVEKIT_URL,
    });
  } catch (error) {
    next(error);
  }
});

// Create live session (enseignant only)
router.post('/', authenticate, authorize('ENSEIGNANT'), async (req, res, next) => {
  try {
    const { courseId, titre, description, scheduledAt, duration } = req.body;

    const session = await prisma.liveSession.create({
      data: {
        courseId,
        enseignantId: req.user.id,
        titre,
        description,
        scheduledAt: new Date(scheduledAt),
        duration,
        roomName: `session-${Date.now()}`,
      },
    });

    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
});

export default router;
