import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get quiz
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const quiz = await prisma.quiz.findUnique({
      where: { id: req.params.id },
    });

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz introuvable' });
    }

    res.json(quiz);
  } catch (error) {
    next(error);
  }
});

// Submit quiz answers
router.post('/:id/submit', authenticate, async (req, res, next) => {
  try {
    const { answers } = req.body;
    const quiz = await prisma.quiz.findUnique({
      where: { id: req.params.id },
    });

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz introuvable' });
    }

    // Calculate score
    const questions = quiz.questions;
    let totalPoints = 0;
    let earnedPoints = 0;
    const results = [];

    questions.forEach((question, index) => {
      totalPoints += question.points || 10;
      const isCorrect = answers[index] === question.correctAnswer;
      if (isCorrect) {
        earnedPoints += question.points || 10;
      }
      results.push({
        question: question.question,
        userAnswer: answers[index],
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation,
      });
    });

    const score = (earnedPoints / totalPoints) * 100;

    // Save progress
    const progress = await prisma.progress.create({
      data: {
        userId: req.user.id,
        quizId: req.params.id,
        score,
        completed: true,
        completedAt: new Date(),
      },
    });

    // Award points
    const pointsToAward = score >= 80 ? 100 : score >= 60 ? 50 : 25;
    await prisma.user.update({
      where: { id: req.user.id },
      data: {
        points: { increment: pointsToAward },
      },
    });

    res.json({
      score,
      totalPoints,
      earnedPoints,
      results,
      pointsAwarded: pointsToAward,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
