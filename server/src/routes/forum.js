import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get forum posts for a course
router.get('/course/:courseId', authenticate, async (req, res, next) => {
  try {
    const posts = await prisma.forumPost.findMany({
      where: { courseId: req.params.courseId },
      include: {
        user: {
          select: { nom: true, photoUrl: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json(posts);
  } catch (error) {
    next(error);
  }
});

// Create forum post
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { courseId, content } = req.body;

    const post = await prisma.forumPost.create({
      data: {
        userId: req.user.id,
        courseId,
        content,
      },
      include: {
        user: {
          select: { nom: true, photoUrl: true },
        },
      },
    });

    // Award points
    await prisma.user.update({
      where: { id: req.user.id },
      data: { points: { increment: 25 } },
    });

    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
});

// Reply to post
router.post('/:id/reply', authenticate, async (req, res, next) => {
  try {
    const { content } = req.body;
    const post = await prisma.forumPost.findUnique({
      where: { id: req.params.id },
    });

    if (!post) {
      return res.status(404).json({ message: 'Post introuvable' });
    }

    const replies = post.replies || [];
    replies.push({
      userId: req.user.id,
      userName: req.user.nom,
      content,
      createdAt: new Date().toISOString(),
    });

    const updatedPost = await prisma.forumPost.update({
      where: { id: req.params.id },
      data: { replies },
    });

    res.json(updatedPost);
  } catch (error) {
    next(error);
  }
});

// Like post
router.post('/:id/like', authenticate, async (req, res, next) => {
  try {
    const post = await prisma.forumPost.update({
      where: { id: req.params.id },
      data: {
        likesCount: { increment: 1 },
      },
    });

    res.json(post);
  } catch (error) {
    next(error);
  }
});

export default router;
