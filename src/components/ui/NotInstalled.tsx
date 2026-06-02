import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface NotInstalledProps {
  packageName: string;
  npm: string;
  accentColor: string;
}

export function NotInstalled({ packageName, npm, accentColor }: NotInstalledProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(`pnpm add ${npm}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center justify-center h-full min-h-[300px] p-8">
      <Card className="max-w-sm w-full text-center">
        <CardContent className="pt-8 pb-7 px-8">
          <div
            className="text-4xl mb-5 block"
            style={{
              '--accent': accentColor,
              filter: 'drop-shadow(0 0 14px color-mix(in srgb, var(--accent) 35%, transparent))',
            } as React.CSSProperties}
          >
            📦
          </div>

          <h2 className="text-lg font-semibold mb-2">
            {packageName} not installed
          </h2>
          <p className="text-sm text-muted-foreground mb-5">
            Install the package to enable this demo.
          </p>

          <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-2.5 mb-4 text-left">
            <span className="text-muted-foreground font-mono text-xs flex-shrink-0">$</span>
            <code className="flex-1 font-mono text-xs text-foreground">pnpm add {npm}</code>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={handleCopy}
                  className="flex-shrink-0"
                >
                  {copied ? <Check className="size-3 text-green-500" /> : <Copy className="size-3" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{copied ? 'Copied!' : 'Copy command'}</TooltipContent>
            </Tooltip>
          </div>

          <p className="text-xs text-muted-foreground/70 leading-relaxed">
            Then set{' '}
            <code className="font-mono text-xs bg-muted px-1.5 py-px rounded text-muted-foreground">
              installed: true
            </code>{' '}
            in{' '}
            <code className="font-mono text-xs bg-muted px-1.5 py-px rounded text-muted-foreground">
              registry/index.ts
            </code>{' '}
            to remove this placeholder.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
