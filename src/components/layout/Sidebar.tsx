import { useState, useEffect } from 'react';
import { Link, useRoute } from 'wouter';
import { registry } from '../../registry';
import type { Package } from '../../registry';
import styles from './Sidebar.module.css';

function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    return stored === 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : '';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return { isDark, toggle: () => setIsDark((d) => !d) };
}

function PackageSection({ pkg }: { pkg: Package }) {
  const [isActive] = useRoute(`/${pkg.id}/:demoId`);
  const [open, setOpen] = useState(isActive ?? false);

  const handleToggle = () => setOpen((o) => !o);

  return (
    <div className={styles.section}>
      <button
        className={styles.packageHeader}
        onClick={handleToggle}
        aria-expanded={open}
        style={{ '--accent': pkg.accentColor } as React.CSSProperties}
      >
        <span className={styles.packageDot} />
        <span className={styles.packageName}>{pkg.name}</span>
        {!pkg.installed && (
          <span className={styles.badge}>not installed</span>
        )}
        <span className={styles.chevron}>{open ? '▾' : '▸'}</span>
      </button>

      {open && (
        <ul className={styles.demoList}>
          {pkg.demos.map((demo) => (
            <DemoLink
              key={demo.id}
              packageId={pkg.id}
              demoId={demo.id}
              title={demo.title}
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
}: {
  packageId: string;
  demoId: string;
  title: string;
}) {
  const href = `/${packageId}/${demoId}`;
  const [isActive] = useRoute(href);

  return (
    <li>
      <Link href={href} className={`${styles.demoLink} ${isActive ? styles.active : ''}`}>
        {title}
      </Link>
    </li>
  );
}

export function Sidebar() {
  const { isDark, toggle } = useTheme();

  return (
    <nav className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>🗺️</span>
        <span className={styles.logoText}>react-maps</span>
        <span className={styles.logoSub}>playground</span>
      </div>

      <div className={styles.nav}>
        {registry.map((pkg) => (
          <PackageSection key={pkg.id} pkg={pkg} />
        ))}
      </div>

      <button className={styles.themeToggle} onClick={toggle} title="Toggle theme">
        <span className={styles.themeToggleIcon}>{isDark ? '☀️' : '🌙'}</span>
        {isDark ? 'Light mode' : 'Dark mode'}
      </button>

      <div className={styles.footer}>
        <span>Add a package → edit</span>
        <code>registry/index.ts</code>
      </div>
    </nav>
  );
}
