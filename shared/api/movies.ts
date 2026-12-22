// URL de l'endpoint de recherche, lue côté serveur uniquement (jamais envoyée au navigateur).
// Exemple dans .env.local : MOVIE_API_URL=http://localhost:8080/movies/search
const MOVIE_API_URL = process.env.MOVIE_API_URL;

export async function searchMovie(entry: string): Promise<unknown> {
  if (!MOVIE_API_URL) {
    throw new Error("MOVIE_API_URL n'est pas défini (voir .env.local)");
  }

  const url = new URL(MOVIE_API_URL);
  url.searchParams.set("query", entry);

  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) {
    throw new Error(`L'API a répondu ${res.status} ${res.statusText}`);
  }
  return res.json();
}
