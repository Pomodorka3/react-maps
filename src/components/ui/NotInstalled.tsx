import styles from './NotInstalled.module.css';

interface NotInstalledProps {
  packageName: string;
  npm: string;
  accentColor: string;
}

export function NotInstalled({ packageName, npm, accentColor }: NotInstalledProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div
          className={styles.icon}
          style={{ '--accent': accentColor } as React.CSSProperties}
        >
          📦
        </div>
        <h2 className={styles.heading}>{packageName} not installed</h2>
        <p className={styles.body}>
          Install the package to enable this demo.
        </p>
        <div className={styles.codeBlock}>
          <span className={styles.prompt}>$</span>
          <code>pnpm add {npm}</code>
          <button
            className={styles.copy}
            onClick={() => navigator.clipboard?.writeText(`pnpm add ${npm}`)}
            title="Copy to clipboard"
          >
            ⎘
          </button>
        </div>
        <p className={styles.hint}>
          Then set{' '}
          <code className={styles.inlineCode}>installed: true</code> in{' '}
          <code className={styles.inlineCode}>registry/index.ts</code> to
          remove this placeholder.
        </p>
      </div>
    </div>
  );
}
