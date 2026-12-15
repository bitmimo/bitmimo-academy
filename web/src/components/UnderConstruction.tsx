import Link from "next/link";
import { Marmot } from "./Marmot";
import { Window } from "./Window";

export function UnderConstruction({ title, line }: { title: string; line: string }) {
  return (
    <main className="main">
      <Window title={`${title}: COMING SOON`} as="h1">
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div className="stripes inset" aria-hidden="true" />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, textAlign: "center", padding: "20px 10px" }}>
            <span className="raised" style={{ display: "flex", background: "var(--chrome)", padding: 8 }}>
              <Marmot size={112} label="The bitMimo marmot" />
            </span>
            <p className="heading-pixel" style={{ fontSize: 34, letterSpacing: 2 }}>
              UNDER CONSTRUCTION
            </p>
            <p className="empty" style={{ maxWidth: 460, fontSize: 14 }}>
              {line}
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
              <Link href="/courses" className="btn">
                BROWSE COURSES &#187;
              </Link>
              <Link href="/" className="btn">
                BACK HOME
              </Link>
            </div>
          </div>
          <div className="stripes inset" aria-hidden="true" />
        </div>
      </Window>
    </main>
  );
}
