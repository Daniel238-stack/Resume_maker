// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview Generates a professional-looking resume from an uploaded document.
 *
 * - generateResumeFromDocument - A function that handles the resume generation process.
 * - GenerateResumeFromDocumentInput - The input type for the generateResumeFromDocument function.
 * - GenerateResumeFromDocumentOutput - The return type for the generateResumeFromDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResumeFromDocumentInputSchema = z.object({
  documentText: z.string().describe('The text extracted from the uploaded document.'),
  jobCategory: z.string().describe('The job category to tailor the resume for.'),
});
export type GenerateResumeFromDocumentInput = z.infer<
  typeof GenerateResumeFromDocumentInputSchema
>;

const GenerateResumeFromDocumentOutputSchema = z.object({
  resume: z.string().describe('The generated resume in text format.'),
});
export type GenerateResumeFromDocumentOutput = z.infer<
  typeof GenerateResumeFromDocumentOutputSchema
>;

export async function generateResumeFromDocument(
  input: GenerateResumeFromDocumentInput
): Promise<GenerateResumeFromDocumentOutput> {
  return generateResumeFromDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateResumeFromDocumentPrompt',
  input: {schema: GenerateResumeFromDocumentInputSchema},
  output: {schema: GenerateResumeFromDocumentOutputSchema},
  prompt: `You are a professional resume writer. Generate a professional-looking resume based on the following document text, adapting its tone and format for the specified job category. 

Document Text: {{{documentText}}}

Job Category: {{{jobCategory}}}

Resume:`, 
});

const generateResumeFromDocumentFlow = ai.defineFlow(
  {
    name: 'generateResumeFromDocumentFlow',
    inputSchema: GenerateResumeFromDocumentInputSchema,
    outputSchema: GenerateResumeFromDocumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
