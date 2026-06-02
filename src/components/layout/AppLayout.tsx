import { Suspense } from 'react';
import { Sidebar } from './Sidebar';
import styles from './AppLayout.module.css';

interface AppLayoutProps {
  children: React.ReactNode;
}

function PageLoader() {
  return (
    <div className={styles.loader}>
      <div className={styles.loaderSpinner} />
      <span>Loading demo…</span>
    </div>
  );
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <main className={styles.main}>
        <Suspense fallback={<PageLoader />}>{children}</Suspense>
      </main>
    </div>
  );
}
