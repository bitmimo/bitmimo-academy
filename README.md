# bitMimo Academy

Learn to code one lesson at a time, then follow a career path to a certificate.
A late-90s web portal look (purples, greys, beveled buttons, a pixel-art marmot) on a modern stack.

| Part | Stack | Folder |
| --- | --- | --- |
| Website | Next.js 16 (App Router), React 19, Redux Toolkit, TypeScript | [`web/`](web) |
| API | Java 21, Spring Boot 3.5, Spring for GraphQL | [`api/`](api) |
| Events | Apache Kafka (KRaft mode, no ZooKeeper) | [`docker-compose.yml`](docker-compose.yml) |

## How it fits together

```
 Browser ──(GraphQL: submitAnswer, progress)──────────┐
    │                                                 ▼
    └──> Next.js server ──(GraphQL: catalog)──> Spring Boot API ──publish──> Kafka topic
         renders pages for SEO                        ▲          academy.lesson-completed.v1
                                                      └──────consume (progress projection)──┘
```

- **Next.js renders course and career pages on the server**, so search engines and link previews see real content.
  Catalog requests are cached for five minutes.
- **Redux Toolkit** holds what changes while someone studies: their anonymous learner id and completed lessons.
- **The API checks answers server-side.** Correct answers never reach the browser (`Lesson.answer` is not in the
  GraphQL schema).
- **Kafka is the record of progress.** A correct answer publishes a `LessonCompletedEvent`. `ProgressProjection`
  consumes the topic and builds each learner's progress. On startup it replays the topic from the beginning, so the
  topic is kept forever (`retention.ms = -1`). Certificates, badges, emails and analytics can subscribe to the same
  events later without touching the lesson code.

## Run it

### Everything in Docker

```bash
docker compose up --build
```

- Site: http://localhost:3000
- GraphiQL (try queries): http://localhost:8080/graphiql
- Kafka from your machine: `localhost:9092`

Progress lives in the Kafka container, so `docker compose down` resets it.

### Day-to-day development

```bash
docker compose up kafka                 # 1. Kafka only
cd api && mvn spring-boot:run           # 2. API on :8080 (needs Java 21 and Maven)
cd web && cp .env.example .env.local    # 3. site on :3000 with hot reload
npm install && npm run dev
```

### Tests

```bash
cd api && mvn verify
cd web && npm run typecheck && npm run build
```

GitHub Actions runs both on every push.

## GraphQL examples

```graphql
{ courses { id name usage lessons { title } } }

{ career(id: "frontend") { title courses { name } otherLanguages } }

mutation {
  submitAnswer(input: { learnerId: "demo", courseId: "javascript", lessonIndex: 0, choice: 1 }) { correct }
}

{ progress(learnerId: "demo") { courseId completedLessons percent } }
```

Watch the events go by:

```bash
docker compose exec kafka /opt/kafka/bin/kafka-console-consumer.sh \
  --bootstrap-server localhost:9092 --topic academy.lesson-completed.v1 --from-beginning
```

## Content

Courses, lessons, quiz questions and career paths are in
[`api/src/main/resources/catalog.json`](api/src/main/resources/catalog.json). Each course has three Beginner lessons
for now; Intermediate and Advanced show as locked.

## Not built yet

- **Accounts.** Learners get an anonymous id stored in the browser. The account menu links are placeholders.
- **A database.** Progress is rebuilt from Kafka at startup. Add Postgres before there is real traffic.
- **Certificates**, including public verification pages that can be shared on LinkedIn.
- **Skill Games and Pricing** (the pages say "Under Construction").
- **Spring Boot 4 upgrade.** The API is on Spring Boot 3.5.
