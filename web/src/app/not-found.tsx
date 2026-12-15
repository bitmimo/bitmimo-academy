import Link from "next/link";
import { Window } from "@/components/Window";

export default function NotFound() {
  return (
    <main className="main">
      <Window title="404: PAGE NOT FOUND" as="h1">
        <p className="empty">
          That page wandered off. <Link href="/courses">Browse the courses &#187;</Link>
        </p>
      </Window>
    </main>
  );
}
