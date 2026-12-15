import Link from "next/link";
import { ContinueProgress } from "@/components/ContinueProgress";
import { CourseTile } from "@/components/CourseTile";
import { Marmot } from "@/components/Marmot";
import { Window } from "@/components/Window";
import { getCareers, getCourses } from "@/lib/catalog";

const FEATURED_COURSES = ["python", "javascript", "java"];
const FEATURED_CAREERS = ["frontend", "backend", "data"];

export default async function HomePage() {
  const [courses, careers] = await Promise.all([getCourses(), getCareers()]);
  const featuredCourses = courses.filter((c) => FEATURED_COURSES.includes(c.id));
  const featuredCareers = careers.filter((c) => FEATURED_CAREERS.includes(c.id));

  return (
    <>
      <div className="welcome">
        <h1>WELCOME BACK!</h1>
        <div className="marquee">
          <span>
            &#9733; NEW! {courses.length} courses and {careers.length} career paths are open &#9733; Skill Games and
            Pricing are coming soon &#9733; Read the bitMimo blog &#9733;
          </span>
        </div>
      </div>
      <main className="main">
        <Window title="CONTINUE PROGRESS">
          <ContinueProgress courses={courses} />
        </Window>

        <Window title="COURSES">
          <div className="grid-cards">
            {featuredCourses.map((c) => (
              <div key={c.id} className="card raised">
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <CourseTile mono={c.mono} size={40} />
                  <h3 className="heading-pixel">{c.name}</h3>
                </div>
                <p>{c.description}</p>
                <p className="muted" style={{ fontSize: 12 }}>
                  3 levels: Beginner, Intermediate, Advanced
                  <br />
                  Certificate awarded on completion
                </p>
                <Link href={`/courses/${c.id}`} style={{ marginTop: "auto", fontSize: 13, fontWeight: 700 }}>
                  Start course &#187;
                </Link>
              </div>
            ))}
          </div>
          <p className="more">
            <Link href="/courses">More courses &#187;</Link>
          </p>
        </Window>

        <Window title="CAREERS">
          <div className="grid-cards">
            {featuredCareers.map((c) => (
              <div key={c.id} className="card raised">
                <h3 className="heading-pixel" style={{ fontSize: 20 }}>
                  {c.title}
                </h3>
                <span className="label" style={{ color: "var(--green)" }}>
                  COURSES ON THIS PATH
                </span>
                <ol style={{ margin: 0, paddingLeft: 22, fontSize: 13, lineHeight: 1.7 }}>
                  {c.courses.map((course) => (
                    <li key={course.id}>{course.name}</li>
                  ))}
                </ol>
                <Link href={`/careers/${c.id}`} style={{ marginTop: "auto", fontSize: 13, fontWeight: 700 }}>
                  View career path &#187;
                </Link>
              </div>
            ))}
          </div>
          <p className="more">
            <Link href="/careers">More careers &#187;</Link>
          </p>
        </Window>

        <Window title="SKILL GAMES">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="stripes inset" aria-hidden="true" />
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <span className="raised" style={{ display: "flex", background: "var(--chrome)", padding: 6 }}>
                <Marmot size={64} />
              </span>
              <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: 6 }}>
                <p className="heading-pixel">UNDER CONSTRUCTION</p>
                <p className="empty">Skill Games are coming soon. Play to earn tokens &amp; badges to share.</p>
              </div>
              <Link href="/games" className="btn">
                PEEK AT GAMES &#187;
              </Link>
            </div>
            <div className="stripes inset" aria-hidden="true" />
          </div>
        </Window>
      </main>
    </>
  );
}
