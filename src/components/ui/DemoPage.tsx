import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface DemoPageProps {
  title: string;
  description: string;
  packageName: string;
  packageColor: string;
  npm: string;
  docsUrl: string;
  children: React.ReactNode;
}

export function DemoPage({
  title,
  description,
  packageName,
  packageColor,
  npm,
  docsUrl,
  children,
}: DemoPageProps) {
  return (
    <div className="flex flex-col h-full min-h-full">
      {/* Header */}
      <header className="px-7 py-6 border-b bg-[var(--c-surface-alt)] flex-shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <Badge
            className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 font-semibold border"
            style={{
              '--accent': packageColor,
              color: 'var(--accent)',
              borderColor: 'color-mix(in srgb, var(--accent) 30%, transparent)',
              background: 'color-mix(in srgb, var(--accent) 10%, transparent)',
            } as React.CSSProperties}
          >
            {packageName}
          </Badge>
          <a
            href={docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-[var(--c-link-muted)] hover:text-[var(--c-link-hover)] transition-colors"
          >
            docs ↗
          </a>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-[var(--c-heading)] mb-2">
          {title}
        </h1>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>

        <Separator className="mb-4" />

        <div className="inline-flex items-center gap-1.5 text-xs bg-[var(--c-hover)] border border-[var(--c-border-strong)] rounded-md px-2.5 py-1.5">
          <span className="bg-red-500 text-white text-[9px] font-black px-1 py-px rounded-sm leading-none">
            npm
          </span>
          <code className="text-[var(--c-code-text)] font-mono">{npm}</code>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col p-7 gap-6 overflow-auto">
        {children}
      </div>
    </div>
  );
}
