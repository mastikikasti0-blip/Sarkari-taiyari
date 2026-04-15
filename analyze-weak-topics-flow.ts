'use server';
/**
 * @fileOverview A Genkit flow for analyzing a user's mock test performance, identifying weak topics, and providing actionable insights.
 *
 * - analyzeWeakTopics - A function that initiates the analysis of mock test results.
 * - AnalyzeWeakTopicsInput - The input type for the analyzeWeakTopics function.
 * - AnalyzeWeakTopicsOutput - The return type for the analyzeWeakTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeWeakTopicsInputSchema = z.object({
  testName: z.string().describe('The name of the mock test.'),
  incorrectQuestions: z
    .array(
      z.object({
        questionText: z.string().describe('The full text of the question.'),
        userAnswer: z.string().describe('The answer provided by the user.'),
        correctAnswer: z.string().describe('The correct answer to the question.'),
        topic: z.string().describe('The specific topic related to the question (e.g., Algebra, Indian History).'),
        subject: z.string().describe('The subject the question belongs to (e.g., Maths, GK, Reasoning).'),
      })
    )
    .describe('An array of questions that the user answered incorrectly.'),
});
export type AnalyzeWeakTopicsInput = z.infer<typeof AnalyzeWeakTopicsInputSchema>;

const AnalyzeWeakTopicsOutputSchema = z.object({
  summary: z.string().describe('An overall summary of the student\'s performance and areas of struggle.'),
  weakTopics: z
    .array(
      z.object({
        topic: z.string().describe('The specific weak topic identified.'),
        subject: z.string().describe('The subject the weak topic belongs to.'),
        reason: z
          .string()
          .describe('Why this topic is considered weak (e.g., multiple incorrect answers, conceptual misunderstanding).'),
        actionableInsight: z
          .string()
          .describe('Concrete, specific advice on how to improve in this topic.'),
      })
    )
    .describe('A list of identified weak topics with reasons and actionable insights.'),
  generalTips: z.string().describe('General study tips applicable to overall test preparation.'),
});
export type AnalyzeWeakTopicsOutput = z.infer<typeof AnalyzeWeakTopicsOutputSchema>;

export async function analyzeWeakTopics(input: AnalyzeWeakTopicsInput): Promise<AnalyzeWeakTopicsOutput> {
  return analyzeWeakTopicsFlow(input);
}

const analyzeWeakTopicsPrompt = ai.definePrompt({
  name: 'analyzeWeakTopicsPrompt',
  input: {schema: AnalyzeWeakTopicsInputSchema},
  output: {schema: AnalyzeWeakTopicsOutputSchema},
  prompt: `You are an expert tutor specializing in Hindi Government Exam preparation. Your task is to analyze a student's mock test performance, specifically focusing on incorrect answers, to identify weak topics and provide actionable study insights.\n\nThe student completed the "{{{testName}}}" mock test.\n\nHere are the questions they answered incorrectly, along with their answer, the correct answer, the subject, and the specific topic:\n\n{{#each incorrectQuestions}}\n---\nSubject: {{{subject}}}\nTopic: {{{topic}}}\nQuestion: {{{questionText}}}\nStudent's Answer: {{{userAnswer}}}\nCorrect Answer: {{{correctAnswer}}}\n---\n{{/each}}\n\nBased on the above incorrect answers, provide a detailed analysis focusing on:\n\n1.  **Overall Summary:** A brief summary of the student's performance, highlighting major areas of struggle.\n2.  **Weak Topics:** Identify 3-5 specific topics where the student showed significant weakness. For each weak topic:\n    *   State the `topic` and `subject`.\n    *   Explain the `reason` why it's considered weak (e.g., "consistently answered incorrectly in this area", "misunderstood fundamental concepts").\n    *   Provide `actionableInsight`: Concrete, specific advice on how to improve in this topic (e.g., "Review chapters on X, practice Y type of problems, focus on Z formula").\n3.  **General Tips:** Offer 2-3 general study tips applicable to their overall test preparation strategy.\n\nEnsure the output adheres strictly to the JSON schema provided.`,
});

const analyzeWeakTopicsFlow = ai.defineFlow(
  {
    name: 'analyzeWeakTopicsFlow',
    inputSchema: AnalyzeWeakTopicsInputSchema,
    outputSchema: AnalyzeWeakTopicsOutputSchema,
  },
  async input => {
    let attempts = 0;
    const maxAttempts = 5;
    while (attempts < maxAttempts) {
      try {
        const {output} = await analyzeWeakTopicsPrompt(input);
        if (!output) {
          throw new Error('Failed to analyze weak topics.');
        }
        return output!;
      } catch (error: any) {
        attempts++;
        const errorMessage = String(error?.message || error || '').toUpperCase();
        const isRetryable = 
          errorMessage.includes('503') || 
          errorMessage.includes('429') || 
          errorMessage.includes('UNAVAILABLE') || 
          errorMessage.includes('HIGH DEMAND') ||
          errorMessage.includes('RATE LIMIT') ||
          errorMessage.includes('OVERLOADED');

        if (attempts >= maxAttempts || !isRetryable) {
          throw error;
        }
        // Exponential backoff: 2s, 4s, 8s, 16s
        await new Promise((resolve) => setTimeout(resolve, Math.pow(2, attempts) * 1000));
      }
    }
    throw new Error('Failed to analyze weak topics after multiple retries.');
  }
);