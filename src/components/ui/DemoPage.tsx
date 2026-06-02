import styles from './DemoPage.module.css';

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
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.meta}>
          <span
            className={styles.tag}
            style={{ '--accent': packageColor } as React.CSSProperties}
          >
            {packageName}
          </span>
          <a
            href={docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.docsLink}
          >
            docs ↗
          </a>
        </div>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        <div className={styles.npmBadge}>
          <span className={styles.npmIcon}>npm</span>
          <code>{npm}</code>
        </div>
      </header>

      <div className={styles.content}>{children}</div>
    </div>
  );
}
