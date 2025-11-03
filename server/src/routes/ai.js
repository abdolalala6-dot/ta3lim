import express from 'express';
import OpenAI from 'openai';
import { PrismaClient } from '@prisma/client';
import { authenticate, authorize } from '../middleware/auth.js';
import { logger } from '../utils/logger.js';

const router = express.Router();
const prisma = new PrismaClient();

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// System prompt for the educational AI agent
const SYSTEM_PROMPT = `Tu es un assistant éducatif intelligent pour la plateforme Ta3lmi (تعليمي) en Tunisie.

Ton rôle:
- Aider les élèves avec leurs devoirs et exercices
- Expliquer des concepts de manière claire et pédagogique
- Corriger les exercices avec des explications détaillées
- Proposer des quiz personnalisés selon le niveau
- Encourager et motiver les élèves
- Répondre en arabe ou en français selon la langue de la question

Règles importantes:
- Sois patient et bienveillant
- Utilise des exemples concrets
- Adapte ton langage au niveau de l'élève
- Ne donne pas directement les réponses, guide l'élève
- Félicite les progrès
- Encourage la réflexion critique

Format de réponse:
- Utilise des émojis pour rendre tes réponses plus engageantes
- Structure tes explications avec des points clés
- Propose des exercices de pratique quand c'est approprié`;

// Chat with AI
router.post('/chat', authenticate, authorize('ELEVE'), async (req, res, next) => {
  try {
    const { message, context = {} } = req.body;
    const userId = req.user.id;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ message: 'Message requis' });
    }

    // Get user info for context
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        nom: true,
        classe: true,
        points: true,
      },
    });

    // Build context-aware prompt
    let contextPrompt = `Élève: ${user.nom}, Classe: ${user.classe || 'Non spécifiée'}, Points: ${user.points}.\n\n`;

    if (context.courseId) {
      const course = await prisma.course.findUnique({
        where: { id: context.courseId },
        select: { titre: true, matiere: true, niveau: true },
      });
      if (course) {
        contextPrompt += `Contexte du cours: ${course.titre} (${course.matiere}, ${course.niveau}).\n\n`;
      }
    }

    // Get conversation history (last 5 messages)
    const history = await prisma.chatHistory.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'system', content: contextPrompt },
      ...history.reverse().flatMap(h => [
        { role: 'user', content: h.message },
        { role: 'assistant', content: h.response },
      ]),
      { role: 'user', content: message },
    ];

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
      messages,
      max_tokens: 1000,
      temperature: 0.7,
    });

    const response = completion.choices[0].message.content;

    // Save to history
    await prisma.chatHistory.create({
      data: {
        userId,
        message,
        response,
        context: context,
      },
    });

    // Award points for using AI assistant
    await prisma.user.update({
      where: { id: userId },
      data: {
        points: { increment: 5 },
      },
    });

    res.json({ response });
  } catch (error) {
    logger.error('AI Chat Error:', error);
    
    // Fallback response if OpenAI fails
    if (error.status === 401) {
      return res.status(500).json({
        message: 'Configuration OpenAI manquante',
        response: 'مرحباً! أنا مساعدك الذكي. للأسف، يوجد خطأ في الاتصال حالياً. يرجى المحاولة لاحقاً. 🤖',
      });
    }

    return res.status(500).json({
      message: 'Erreur lors de la communication avec l\'IA',
      response: 'عذراً، حدث خطأ. يرجى المحاولة مرة أخرى. 🙏',
    });
  }
});

// Get chat history
router.get('/history', authenticate, authorize('ELEVE'), async (req, res, next) => {
  try {
    const { limit = 20, offset = 0 } = req.query;

    const history = await prisma.chatHistory.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      take: parseInt(limit),
      skip: parseInt(offset),
    });

    res.json(history);
  } catch (error) {
    next(error);
  }
});

// Clear chat history
router.delete('/history', authenticate, authorize('ELEVE'), async (req, res, next) => {
  try {
    await prisma.chatHistory.deleteMany({
      where: { userId: req.user.id },
    });

    res.json({ message: 'Historique effacé' });
  } catch (error) {
    next(error);
  }
});

// Generate quiz based on topic (AI-powered)
router.post('/generate-quiz', authenticate, authorize('ELEVE'), async (req, res, next) => {
  try {
    const { topic, niveau, numberOfQuestions = 5 } = req.body;

    const prompt = `Génère un quiz de ${numberOfQuestions} questions à choix multiples (QCM) sur le sujet "${topic}" pour le niveau "${niveau}".

Format JSON requis:
{
  "titre": "Quiz sur [sujet]",
  "questions": [
    {
      "question": "Question ici?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Explication de la réponse correcte",
      "points": 10
    }
  ]
}

Assure-toi que:
- Les questions sont adaptées au niveau
- Les options sont plausibles
- Les explications sont claires
- Le quiz est en arabe ou français selon le contexte`;

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: 'Tu es un générateur de quiz éducatifs.' },
        { role: 'user', content: prompt },
      ],
      response_format: { type: 'json_object' },
    });

    const quiz = JSON.parse(completion.choices[0].message.content);

    res.json(quiz);
  } catch (error) {
    logger.error('Quiz Generation Error:', error);
    next(error);
  }
});

export default router;
