import { findDemo, findPackage } from './registry';
import styles from './DemoRoute.module.css';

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
      <div className={styles.notFound}>
        <h2>Unknown package: <code>{packageId}</code></h2>
        <p>Add it to <code>src/registry/index.ts</code>.</p>
      </div>
    );
  }

  if (!demo) {
    return (
      <div className={styles.notFound}>
        <h2>Unknown demo: <code>{demoId}</code></h2>
        <p>Add it to the <code>{pkg.name}</code> entry in <code>src/registry/index.ts</code>.</p>
      </div>
    );
  }

  const Component = demo.component;
  return <Component />;
}
