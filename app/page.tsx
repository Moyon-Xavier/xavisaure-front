import { Suspense } from "react";
import SearchBar from "@/shared/ui/searchbar";
import { searchMovie } from "@/shared/api/movies";

export default function Home(props: PageProps<"/">) {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-8 px-6 py-24">
        <Suspense fallback={<SearchBar />}>
          <SearchBarWithQuery searchParams={props.searchParams} />
        </Suspense>
        <Suspense fallback={<p className="text-zinc-500">Chargement…</p>}>
          <Results searchParams={props.searchParams} />
        </Suspense>
      </main>
    </div>
  );
}

async function getQuery(searchParams: PageProps<"/">["searchParams"]) {
  const { q } = await searchParams;
  return (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
}

async function SearchBarWithQuery({
  searchParams,
}: Pick<PageProps<"/">, "searchParams">) {
  return <SearchBar defaultValue={await getQuery(searchParams)} />;
}

async function Results({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const query = await getQuery(searchParams);
  if (!query) return null;

  let data: unknown;
  try {
    data = await searchMovie(query);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return <p className="text-red-600">Erreur : {message}</p>;
  }

  return (
    <pre className="w-full overflow-auto rounded-xl bg-zinc-900 p-4 text-sm text-zinc-100">
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}
