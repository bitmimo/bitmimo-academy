// Minimal GraphQL client: a POST with fetch. Swap for urql or Apollo if the
// app grows into subscriptions or a normalized cache.

type GraphQLResponse<T> = { data?: T; errors?: { message: string }[] };

async function request<T>(url: string, query: string, variables: object, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    ...init,
  });
  if (!res.ok) throw new Error(`GraphQL request failed: ${res.status}`);
  const body = (await res.json()) as GraphQLResponse<T>;
  if (body.errors?.length) throw new Error(body.errors.map((e) => e.message).join("; "));
  if (!body.data) throw new Error("GraphQL response had no data");
  return body.data;
}

/** For the browser (Redux thunks). */
export function clientRequest<T>(query: string, variables: object = {}): Promise<T> {
  const url = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/graphql";
  return request<T>(url, query, variables);
}

/** For Server Components. The catalog changes rarely, so cache it for five minutes. */
export function serverRequest<T>(query: string, variables: object = {}): Promise<T> {
  const url = process.env.API_URL ?? "http://localhost:8080/graphql";
  return request<T>(url, query, variables, { next: { revalidate: 300 } });
}
