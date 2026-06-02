interface MapCanvasProps {
  height?: number;
  children: React.ReactNode;
  label?: string;
}

export function MapCanvas({ height = 480, children, label }: MapCanvasProps) {
  return (
    <div
      className="rounded-xl overflow-hidden border border-[var(--c-border-alt)] bg-[var(--c-canvas)] relative"
    >
      {label && (
        <div className="absolute top-2.5 left-2.5 z-[999] text-[11px] font-semibold text-[var(--c-code-text)] bg-[var(--c-overlay)] backdrop-blur-sm px-2.5 py-1 rounded-md border border-[var(--c-border-alt)] pointer-events-none">
          {label}
        </div>
      )}
      <div style={{ height }} className="w-full overflow-hidden relative">
        {children}
      </div>
    </div>
  );
}
