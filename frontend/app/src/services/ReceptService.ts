import type { receptType } from "../types/ReceptType";

const GRAPHQL_URL = "http://localhost:8000/graphql";

export async function getReceptek(): Promise<receptType[]> {
  const query = `
    query GetReceptek {
      receptek {
        id
        nev
        kat_id
        kep_eleresi_ut
        leiras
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
    throw new Error("Failed to fetch receptek");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.receptek;
}

export async function getReceptekByKategoria(katId: number): Promise<receptType[]> {
  const query = `
    query GetReceptekByKategoria($katId: ID) {
      receptek(kat_id: $katId) {
        id
        nev
        kat_id
        kep_eleresi_ut
        leiras
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query, variables: { katId } }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch receptek");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.receptek;
}

export async function postRecept(ujRecept: Omit<receptType, 'id'>): Promise<receptType> {
  const mutation = `
    mutation CreateRecept($input: ReceptInput!) {
      createRecept(input: $input) {
        id
        nev
        kat_id
        kep_eleresi_ut
        leiras
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query: mutation,
      variables: { input: ujRecept },
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to post recept");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.createRecept;
}

export async function deleteRecept(id: number): Promise<void> {
  const mutation = `
    mutation DeleteRecept($id: ID!) {
      deleteRecept(id: $id) {
        id
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query: mutation,
      variables: { id },
    }),
  });

  if (!response.ok) {
    throw new Error("Nem sikerült törölni a receptet!");
  }

  const json = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }
}