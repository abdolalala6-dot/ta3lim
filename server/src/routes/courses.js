import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get all courses (with filters)
router.get('/', async (req, res, next) => {
  try {
    const { niveau, matiere, search, limit = 20, offset = 0 } = req.query;

    const where = {};
    if (niveau) where.niveau = niveau;
    if (matiere) where.matiere = { contains: matiere };
    if (search) where.titre = { contains: search };

    const courses = await prisma.course.findMany({
      where,
      take: parseInt(limit),
      skip: parseInt(offset),
      include: {
        enseignant: {
          select: { nom: true, prenom: true, photoUrl: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.course.count({ where });

    res.json({ courses, total });
  } catch (error) {
    next(error);
  }
});

// Get course by ID
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const course = await prisma.course.findUnique({
      where: { id: req.params.id },
      include: {
        enseignant: {
          select: { nom: true, prenom: true, photoUrl: true },
        },
        quiz: true,
        forumPosts: {
          include: {
            user: {
              select: { nom: true, photoUrl: true },
            },
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!course) {
      return res.status(404).json({ message: 'Cours introuvable' });
    }

    res.json(course);
  } catch (error) {
    next(error);
  }
});

// Increment views
router.post('/:id/view', authenticate, async (req, res, next) => {
  try {
    await prisma.course.update({
      where: { id: req.params.id },
      data: {
        viewsCount: { increment: 1 },
      },
    });

    res.json({ message: 'Vue enregistrée' });
  } catch (error) {
    next(error);
  }
});

// Create course (enseignant only)
router.post('/', authenticate, authorize('ENSEIGNANT', 'ADMIN'), async (req, res, next) => {
  try {
    const {
      titre,
      niveau,
      matiere,
      description,
      videoUrl,
      pdfUrl,
      magazineUrl,
      thumbnail,
      duration,
    } = req.body;

    const course = await prisma.course.create({
      data: {
        titre,
        niveau,
        matiere,
        description,
        videoUrl,
        pdfUrl,
        magazineUrl,
        thumbnail,
        duration,
        enseignantId: req.user.id,
      },
    });

    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
});

// Update course
router.put('/:id', authenticate, authorize('ENSEIGNANT', 'ADMIN'), async (req, res, next) => {
  try {
    const course = await prisma.course.findUnique({
      where: { id: req.params.id },
    });

    if (!course) {
      return res.status(404).json({ message: 'Cours introuvable' });
    }

    if (course.enseignantId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    const updatedCourse = await prisma.course.update({
      where: { id: req.params.id },
      data: req.body,
    });

    res.json(updatedCourse);
  } catch (error) {
    next(error);
  }
});

// Delete course
router.delete('/:id', authenticate, authorize('ENSEIGNANT', 'ADMIN'), async (req, res, next) => {
  try {
    const course = await prisma.course.findUnique({
      where: { id: req.params.id },
    });

    if (!course) {
      return res.status(404).json({ message: 'Cours introuvable' });
    }

    if (course.enseignantId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    await prisma.course.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'Cours supprimé' });
  } catch (error) {
    next(error);
  }
});

export default router;
