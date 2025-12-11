'use client';

import React from 'react';
import { Download, FileWarning, Loader2, Sparkles } from 'lucide-react';
import type { Template } from '@/app/page';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ResumePreviewProps {
  resume: string | null;
  template: Template;
  isLoading: boolean;
}

const parseResumeText = (text: string | null) => {
  if (!text) return { __html: '' };

  const lines = text.split('\n');
  let html = '';
  let inList = false;

  const closeList = () => {
    if (inList) {
      html += '</ul>';
      inList = false;
    }
  };

  lines.forEach(line => {
    const trimmedLine = line.trim();
    if (trimmedLine.startsWith('### ')) {
      closeList();
      html += `<h3 class="text-lg font-bold mt-4 mb-2 font-headline">${trimmedLine.substring(4)}</h3>`;
    } else if (trimmedLine.startsWith('## ')) {
      closeList();
      html += `<h2 class="text-xl font-bold mt-6 mb-3 font-headline">${trimmedLine.substring(3)}</h2>`;
    } else if (trimmedLine.startsWith('# ')) {
      closeList();
      html += `<h1 class="text-3xl font-bold mb-4 font-headline">${trimmedLine.substring(2)}</h1>`;
    } else if (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- ')) {
      if (!inList) {
        html += '<ul class="list-disc space-y-1">';
        inList = true;
      }
      html += `<li>${trimmedLine.substring(2)}</li>`;
    } else {
      if (trimmedLine.length > 0) {
        closeList();
        html += `<p class="my-1">${trimmedLine}</p>`;
      } else {
         // This handles empty lines, creating some vertical space.
        if(!inList) html += `<div class="h-4"></div>`;
      }
    }
  });

  closeList();
  return { __html: html };
};


const handleDownload = () => {
  window.print();
};

export default function ResumePreview({
  resume,
  template,
  isLoading,
}: ResumePreviewProps) {
  const parsedResume = React.useMemo(() => parseResumeText(resume), [resume]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-lg font-semibold text-primary">Crafting your resume...</p>
          <p className="text-muted-foreground">The AI is working its magic. This may take a moment.</p>
        </div>
      );
    }

    if (!resume) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
          <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-lg font-semibold">Your resume will appear here</p>
          <p className="text-muted-foreground">
            Fill out the details on the left and let our AI create a masterpiece for you.
          </p>
        </div>
      );
    }

    return (
      <div id="resume-preview-wrapper" className="bg-card shadow-lg mx-auto p-8 lg:p-12 print:shadow-none print:p-0">
        <div
          id="resume-preview"
          className={`resume-template ${template}`}
          dangerouslySetInnerHTML={parsedResume}
        />
      </div>
    );
  };

  return (
    <Card className="h-[calc(100vh-10rem)] flex flex-col shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between print:hidden">
        <div>
            <CardTitle className="font-headline text-2xl">Resume Preview</CardTitle>
            <CardDescription>Review and download your generated resume.</CardDescription>
        </div>
        <Button
          variant="default"
          onClick={handleDownload}
          disabled={!resume || isLoading}
          aria-label="Download resume as PDF"
        >
          <Download className="mr-2 h-4 w-4" />
          Download
        </Button>
      </CardHeader>
      <CardContent className="flex-1 bg-muted/50 p-4 rounded-b-lg overflow-hidden">
        <ScrollArea className="h-full w-full">
          <div className="p-4">
             {renderContent()}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
