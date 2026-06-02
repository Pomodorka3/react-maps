import { Suspense } from 'react';
import { Sidebar } from './Sidebar';

interface AppLayoutProps {
  children: React.ReactNode;
}

function PageLoader() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground text-sm">
      <div className="w-7 h-7 rounded-full border-2 border-[var(--c-spinner-track)] border-t-primary animate-spin" />
      <span>Loading demo…</span>
    </div>
  );
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto flex flex-col">
        <Suspense fallback={<PageLoader />}>{children}</Suspense>
      </main>
    </div>
  );
}
