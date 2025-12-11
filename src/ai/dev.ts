import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-uploaded-document.ts';
import '@/ai/flows/generate-resume-from-document.ts';
import '@/ai/flows/tailor-resume-to-job-category.ts';