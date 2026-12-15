export function ProgressBar({ percent, label, className = "" }: { percent: number; label: string; className?: string }) {
  return (
    <div
      className={`progress inset ${className}`}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div style={{ width: `${percent}%` }} />
    </div>
  );
}
