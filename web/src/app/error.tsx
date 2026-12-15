"use client";

import { Marmot } from "@/components/Marmot";
import { Window } from "@/components/Window";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="main">
      <Window title="ERROR" as="h1">
        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <Marmot size={64} />
          <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: 10 }}>
            <p className="heading-pixel">The server marmot is asleep.</p>
            <p className="empty">We could not load the course catalog. Is the API running on port 8080?</p>
            <button type="button" className="btn" style={{ alignSelf: "flex-start" }} onClick={reset}>
              TRY AGAIN
            </button>
          </div>
        </div>
      </Window>
    </main>
  );
}
