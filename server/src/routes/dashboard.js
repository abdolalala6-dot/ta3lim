import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Eleve Dashboard
router.get('/eleve', authenticate, authorize('ELEVE'), async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [progress, recentCourses, stats] = await Promise.all([
      prisma.progress.findMany({
        where: { userId },
        include: { course: true, quiz: true },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
      prisma.course.findMany({
        take: 6,
        orderBy: { createdAt: 'desc' },
        include: {
          enseignant: { select: { nom: true } },
        },
      }),
      prisma.progress.aggregate({
        where: { userId },
        _count: { id: true },
        _avg: { score: true },
      }),
    ]);

    res.json({
      progress,
      recentCourses,
      stats: {
        totalCourses: stats._count.id,
        averageScore: stats._avg.score || 0,
      },
      user: req.user,
    });
  } catch (error) {
    next(error);
  }
});

// Parent Dashboard
router.get('/parent', authenticate, authorize('PARENT'), async (req, res, next) => {
  try {
    const children = await prisma.user.findMany({
      where: { parentId: req.user.id },
      include: {
        progress: {
          include: { course: true },
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
    });

    res.json({ children });
  } catch (error) {
    next(error);
  }
});

// Enseignant Dashboard
router.get('/enseignant', authenticate, authorize('ENSEIGNANT'), async (req, res, next) => {
  try {
    const [courses, liveSessions, stats] = await Promise.all([
      prisma.course.findMany({
        where: { enseignantId: req.user.id },
        include: {
          _count: { select: { forumPosts: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.liveSession.findMany({
        where: { enseignantId: req.user.id },
        orderBy: { scheduledAt: 'desc' },
        take: 10,
      }),
      prisma.course.aggregate({
        where: { enseignantId: req.user.id },
        _sum: { viewsCount: true },
        _count: { id: true },
      }),
    ]);

    res.json({
      courses,
      liveSessions,
      stats: {
        totalCourses: stats._count.id,
        totalViews: stats._sum.viewsCount || 0,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Admin Dashboard
router.get('/admin', authenticate, authorize('ADMIN'), async (req, res, next) => {
  try {
    const [users, courses, subscriptions, stats] = await Promise.all([
      prisma.user.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          email: true,
          nom: true,
          role: true,
          createdAt: true,
        },
      }),
      prisma.course.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          enseignant: { select: { nom: true } },
        },
      }),
      prisma.subscription.groupBy({
        by: ['plan'],
        _count: { id: true },
      }),
      prisma.stats.findFirst(),
    ]);

    const usersByRole = await prisma.user.groupBy({
      by: ['role'],
      _count: { id: true },
    });

    res.json({
      users,
      courses,
      subscriptions,
      stats,
      usersByRole,
    });
  } catch (error) {
    next(error);
  }
});

// Get progress
router.get('/progress', authenticate, async (req, res, next) => {
  try {
    const progress = await prisma.progress.findMany({
      where: { userId: req.user.id },
      include: {
        course: true,
        quiz: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json(progress);
  } catch (error) {
    next(error);
  }
});

export default router;
