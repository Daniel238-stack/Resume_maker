import { NotebookPen } from 'lucide-react';

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <NotebookPen className="h-6 w-6 text-primary" aria-hidden="true" />
          <span className="ml-2 text-lg font-bold font-headline text-primary">
            ResumeCraft AI
          </span>
        </div>
      </div>
    </header>
  );
}
