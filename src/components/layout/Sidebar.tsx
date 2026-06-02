import { useState, useEffect } from 'react';
import { Link, useRoute } from 'wouter';
import { Moon, Sun, Map } from 'lucide-react';
import { registry } from '../../registry';
import type { Package } from '../../registry';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function useTheme() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : '';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return { isDark, toggle: () => setIsDark((d) => !d) };
}

function PackageSection({ pkg }: { pkg: Package }) {
  const [isActive] = useRoute(`/${pkg.id}/:demoId`);
  const [open, setOpen] = useState(isActive ?? false);

  return (
    <div className="border-b border-[var(--c-border)]">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn(
          'flex w-full items-center gap-2.5 px-4 py-2.5 text-xs font-semibold tracking-wide',
          'text-[var(--c-nav)] transition-colors hover:bg-[var(--c-hover)] hover:text-[var(--c-heading)]',
          'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring',
        )}
        style={{ '--accent': pkg.accentColor } as React.CSSProperties}
      >
        <span
          className="size-2 rounded-full flex-shrink-0 transition-shadow"
          style={{ background: 'var(--accent, #555568)' }}
        />
        <span className="flex-1 truncate text-left">{pkg.name}</span>
        {!pkg.installed && (
          <Badge variant="outline" className="text-[9px] h-4 px-1.5 font-medium">
            not installed
          </Badge>
        )}
        <span className="text-[var(--c-chevron)] text-[10px]">{open ? '▾' : '▸'}</span>
      </button>

      {open && (
        <ul className="pb-1">
          {pkg.demos.map((demo) => (
            <DemoLink
              key={demo.id}
              packageId={pkg.id}
              demoId={demo.id}
              title={demo.title}
              accentColor={pkg.accentColor}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function DemoLink({
  packageId,
  demoId,
  title,
  accentColor,
}: {
  packageId: string;
  demoId: string;
  title: string;
  accentColor: string;
}) {
  const href = `/${packageId}/${demoId}`;
  const [isActive] = useRoute(href);

  return (
    <li>
      <Link
        href={href}
        className={cn(
          'block py-[7px] pl-8 pr-4 text-xs ml-3.5',
          'border-l-2 transition-colors',
          isActive
            ? 'text-[var(--c-heading)] bg-[var(--c-active)]'
            : 'text-[var(--c-secondary)] border-transparent hover:bg-[var(--c-hover)] hover:text-[var(--c-text)]',
        )}
        style={isActive ? ({ borderLeftColor: accentColor } as React.CSSProperties) : undefined}
      >
        {title}
      </Link>
    </li>
  );
}

export function Sidebar() {
  const { isDark, toggle } = useTheme();

  return (
    <nav className="flex flex-col w-60 min-w-60 h-screen bg-[var(--c-surface)] border-r border-[var(--c-border)] sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-[var(--c-border)] flex-shrink-0">
        <Map className="size-4 text-[var(--c-muted)]" />
        <span className="text-sm font-bold text-[var(--c-heading)] tracking-tight">
          react-maps
        </span>
        <Badge variant="secondary" className="ml-auto text-[10px] px-1.5 py-0.5 tracking-wider uppercase">
          playground
        </Badge>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-2 overflow-y-auto">
        {registry.map((pkg) => (
          <PackageSection key={pkg.id} pkg={pkg} />
        ))}
      </div>

      {/* Theme toggle */}
      <div className="border-t border-[var(--c-border)] flex-shrink-0">
        <Button
          variant="ghost"
          onClick={toggle}
          className="w-full justify-start gap-2 rounded-none h-10 px-4 text-xs text-[var(--c-muted)] font-normal"
        >
          {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          {isDark ? 'Light mode' : 'Dark mode'}
        </Button>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-[var(--c-border)] flex-shrink-0">
        <p className="text-[10px] text-[var(--c-faint)] leading-relaxed">
          Add a package → edit
        </p>
        <code className="text-[10px] text-[var(--c-muted)] bg-[var(--c-hover)] px-1.5 py-0.5 rounded mt-0.5 block w-fit">
          registry/index.ts
        </code>
      </div>
    </nav>
  );
}
