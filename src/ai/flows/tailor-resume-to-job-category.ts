'use server';

/**
 * @fileOverview This file defines a Genkit flow that tailors a resume to a specific job category.
 *
 * - tailorResumeToJobCategory - A function that tailors the resume to a specific job category.
 * - TailorResumeToJobCategoryInput - The input type for the tailorResumeToJobCategory function.
 * - TailorResumeToJobCategoryOutput - The return type for the tailorResumeToJobCategory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TailorResumeToJobCategoryInputSchema = z.object({
  resume: z
    .string()
    .describe('The resume content to be tailored.'),
  jobCategory: z.string().describe('The job category to tailor the resume to.'),
});

export type TailorResumeToJobCategoryInput = z.infer<
  typeof TailorResumeToJobCategoryInputSchema
>;

const TailorResumeToJobCategoryOutputSchema = z.object({
  tailoredResume: z
    .string()
    .describe('The tailored resume content, adapted for the job category.'),
});

export type TailorResumeToJobCategoryOutput = z.infer<
  typeof TailorResumeToJobCategoryOutputSchema
>;

export async function tailorResumeToJobCategory(
  input: TailorResumeToJobCategoryInput
): Promise<TailorResumeToJobCategoryOutput> {
  return tailorResumeToJobCategoryFlow(input);
}

const tailorResumeToJobCategoryPrompt = ai.definePrompt({
  name: 'tailorResumeToJobCategoryPrompt',
  input: {schema: TailorResumeToJobCategoryInputSchema},
  output: {schema: TailorResumeToJobCategoryOutputSchema},
  prompt: `You are an expert resume writer, skilled at tailoring resumes to specific job categories.

  Please adapt the following resume to be suitable for the job category: {{{jobCategory}}}.
  Ensure that the resume's tone, format, and content are optimized for this category.

  Here is the resume:
  {{{resume}}}`,
});

const tailorResumeToJobCategoryFlow = ai.defineFlow(
  {
    name: 'tailorResumeToJobCategoryFlow',
    inputSchema: TailorResumeToJobCategoryInputSchema,
    outputSchema: TailorResumeToJobCategoryOutputSchema,
  },
  async input => {
    const {output} = await tailorResumeToJobCategoryPrompt(input);
    return output!;
  }
);
