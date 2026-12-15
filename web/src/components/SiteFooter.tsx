import Link from "next/link";
import { BLOG_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="footer">
      <p>
        [ <Link href="/">Home</Link> | <Link href="/courses">Courses</Link> | <Link href="/careers">Careers</Link> |{" "}
        <Link href="/games">Games</Link> | <Link href="/pricing">Pricing</Link> |{" "}
        <a href={BLOG_URL} target="_blank" rel="noopener">
          Blog
        </a>{" "}
        ]
      </p>
      <span style={{ font: "14px var(--font-pixel)", letterSpacing: 2 }}>BIT MIMO &#169; {new Date().getFullYear()}</span>
      <span className="badge inset">BEST VIEWED AT 800&#215;600</span>
    </footer>
  );
}
