import type { kategoriaType } from "../types/kategoriaTypes";

const GRAPHQL_URL = "http://localhost:8000/graphql";

export async function getKategoriak(): Promise<kategoriaType[]> {
  const query = `
    query GetKategoriak {
      kategoriak {
        id
        nev
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch kategoriak");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.kategoriak;
}