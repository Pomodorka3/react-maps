import { findDemo, findPackage } from './registry';

interface DemoRouteProps {
  packageId: string;
  demoId: string;
}

/**
 * Resolves the current URL to a demo component and renders it.
 * Handles unknown package / demo gracefully.
 */
export function DemoRoute({ packageId, demoId }: DemoRouteProps) {
  const pkg = findPackage(packageId);
  const demo = findDemo(packageId, demoId);

  if (!pkg) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[300px] gap-3 text-center px-8">
        <h2 className="text-lg font-semibold text-muted-foreground">
          Unknown package:{' '}
          <code className="font-mono text-sm bg-muted px-1.5 py-0.5 rounded text-orange-500">
            {packageId}
          </code>
        </h2>
        <p className="text-sm text-muted-foreground">
          Add it to{' '}
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
            src/registry/index.ts
          </code>
          .
        </p>
      </div>
    );
  }

  if (!demo) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[300px] gap-3 text-center px-8">
        <h2 className="text-lg font-semibold text-muted-foreground">
          Unknown demo:{' '}
          <code className="font-mono text-sm bg-muted px-1.5 py-0.5 rounded text-orange-500">
            {demoId}
          </code>
        </h2>
        <p className="text-sm text-muted-foreground">
          Add it to the{' '}
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
            {pkg.name}
          </code>{' '}
          entry in{' '}
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
            src/registry/index.ts
          </code>
          .
        </p>
      </div>
    );
  }

  const Component = demo.component;
  return <Component />;
}
