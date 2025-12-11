'use server';

import { generateResumeFromDocument } from '@/ai/flows/generate-resume-from-document';

export async function createResumeAction(
  documentText: string,
  jobCategory: string
) {
  try {
    if (!documentText || !jobCategory) {
      return { success: false, error: 'Document text and job category are required.' };
    }
    const result = await generateResumeFromDocument({ documentText, jobCategory });
    return { success: true, resume: result.resume };
  } catch (error) {
    console.error('Error generating resume:', error);
    // Return a generic error message to the client for security
    return { success: false, error: 'An unexpected error occurred while generating the resume. Please try again later.' };
  }
}
