export function CourseTile({ mono, size = 36 }: { mono: string; size?: number }) {
  return (
    <span className="tile" aria-hidden="true" style={{ width: size, height: size }}>
      {mono}
    </span>
  );
}
