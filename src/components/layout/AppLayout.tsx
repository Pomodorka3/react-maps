import { Suspense } from 'react';
import { Moon, Sun } from 'lucide-react';
import { AppSidebar } from './Sidebar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { useTheme } from '@/hooks/use-theme';

interface AppLayoutProps {
  children: React.ReactNode;
}

function PageLoader() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground text-sm">
      <div className="size-7 rounded-full border-2 border-[var(--c-spinner-track)] border-t-primary animate-spin" />
      <span>Loading demo…</span>
    </div>
  );
}

export function AppLayout({ children }: AppLayoutProps) {
  const { isDark, toggle } = useTheme();

  return (
    <SidebarProvider className="h-svh overflow-hidden">
      <AppSidebar />
      <SidebarInset className="overflow-hidden flex flex-col">
        {/* Topbar: trigger + theme toggle */}
        <header className="flex h-10 flex-shrink-0 items-center gap-1 border-b px-3">
          <SidebarTrigger className="size-7" />
          <Separator orientation="vertical" className="h-4 mx-1" />
          <span className="text-xs text-muted-foreground flex-1 truncate">
            react-maps playground
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={toggle}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          </Button>
        </header>

        {/* Main content */}
        <div className="flex-1 overflow-auto flex flex-col min-h-0">
          <Suspense fallback={<PageLoader />}>{children}</Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
