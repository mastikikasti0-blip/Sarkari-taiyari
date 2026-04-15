'use server';
/**
 * @fileOverview A flow for retrieving multiple-choice questions (MCQs) from static data.
 * Removed Gemini API dependency to ensure 100% availability.
 */

import { z } from 'genkit';
import { STATIC_QUIZ_DATA, QuizQuestion } from '@/data/static-quiz-data';

const QuestionOptionSchema = z.object({
  textEn: z.string().describe('Option text in English.'),
  textHi: z.string().describe('Option text in Hindi.'),
});

const QuestionSchema = z.object({
  questionTextEn: z.string().describe('The question text in English.'),
  questionTextHi: z.string().describe('The question text in Hindi.'),
  options: z.array(QuestionOptionSchema).describe('The list of multiple-choice options.'),
  correctAnswerIndex: z
    .number()
    .describe('The zero-based index of the correct option in the options array.'),
  explanationEn: z.string().describe('A detailed explanation for the correct answer in English.'),
  explanationHi: z.string().describe('A detailed explanation for the correct answer in Hindi.'),
});

const GenerateQuizQuestionsInputSchema = z.object({
  subject: z.string().describe('The subject for which to generate questions (e.g., Mathematics, Reasoning, General Knowledge).'),
  difficultyLevel:
    z.enum(['Easy', 'Medium', 'Hard']).optional().describe('The difficulty level (Ignored in static mode).'),
  numberOfQuestions:
    z.number().int().min(1).max(20).describe('The number of questions to generate (between 1 and 20).'),
});
export type GenerateQuizQuestionsInput = z.infer<typeof GenerateQuizQuestionsInputSchema>;

const GenerateQuizQuestionsOutputSchema = z.object({
  questions: z.array(QuestionSchema).describe('An array of retrieved multiple-choice questions.'),
});
export type GenerateQuizQuestionsOutput = z.infer<typeof GenerateQuizQuestionsOutputSchema>;

/**
 * Retrieves a random sample of questions from static data.
 */
export async function generateQuizQuestions(
  input: GenerateQuizQuestionsInput
): Promise<GenerateQuizQuestionsOutput> {
  const { subject, numberOfQuestions } = input;
  
  // Find questions for the subject, default to General Knowledge if not found
  const subjectQuestions = STATIC_QUIZ_DATA[subject] || STATIC_QUIZ_DATA['General Knowledge'];
  
  // Shuffle and select the requested number of questions
  const shuffled = [...subjectQuestions].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, Math.min(numberOfQuestions, shuffled.length));

  return {
    questions: selected as any[]
  };
}
