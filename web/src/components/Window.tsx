import type { ReactNode } from "react";

/** A section drawn as a 90s application window: purple title bar, beveled frame. */
export function Window({
  title,
  as: Heading = "h2",
  children,
  id,
}: {
  title: string;
  as?: "h1" | "h2";
  children: ReactNode;
  id?: string;
}) {
  return (
    <section className="window" aria-labelledby={id}>
      <div className="window-title">
        <Heading id={id}>{title}</Heading>
        <span className="window-controls" aria-hidden="true">
          <span className="raised">_</span>
          <span className="raised">&#9633;</span>
          <span className="raised">&#215;</span>
        </span>
      </div>
      <div className="window-body">{children}</div>
    </section>
  );
}
