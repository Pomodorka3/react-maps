import styles from './MapCanvas.module.css';

interface MapCanvasProps {
  /** Height in pixels (default 480) */
  height?: number;
  children: React.ReactNode;
  label?: string;
}

/**
 * Bordered container that wraps any map instance.
 * Gives every demo a consistent frame regardless of library.
 * Export this into your target project if you need the same chrome.
 */
export function MapCanvas({ height = 480, children, label }: MapCanvasProps) {
  return (
    <div className={styles.wrapper}>
      {label && <div className={styles.label}>{label}</div>}
      <div className={styles.canvas} style={{ height }}>
        {children}
      </div>
    </div>
  );
}
