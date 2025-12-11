'use client';

import { useState } from 'react';
import SiteHeader from '@/components/site-header';
import ResumeControls from '@/components/resume-controls';
import ResumePreview from '@/components/resume-preview';

export type Template = 'modern' | 'classic' | 'creative';

export default function Home() {
  const [resume, setResume] = useState<string | null>(null);
  const [template, setTemplate] = useState<Template>('modern');
  const [isLoading, setIsLoading] = useState(false);
  const [documentText, setDocumentText] = useState('');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SiteHeader />
      <main className="flex-1 w-full max-w-screen-2xl mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-8">
              <ResumeControls
                setResume={setResume}
                template={template}
                setTemplate={setTemplate}
                setIsLoading={setIsLoading}
                isLoading={isLoading}
                documentText={documentText}
                setDocumentText={setDocumentText}
              />
            </div>
          </div>
          <div className="lg:col-span-8 xl:col-span-9">
            <ResumePreview
              resume={resume}
              template={template}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
