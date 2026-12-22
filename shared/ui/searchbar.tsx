import Form from "next/form";

type SearchBarProps = {
  action?: string;
  placeholder?: string;
  defaultValue?: string;
};

export default function SearchBar({
  action = "/",
  placeholder = "Rechercher…",
  defaultValue,
}: SearchBarProps) {
  return (
    <search className="w-full">
      <Form action={action} className="flex w-full items-center gap-2">
        <label htmlFor="search-q" className="sr-only">
          Rechercher
        </label>
        <input
          id="search-q"
          name="q"
          type="search"
          defaultValue={defaultValue}
          placeholder={placeholder}
          autoComplete="off"
          className="h-12 flex-1 rounded-full border border-zinc-300 bg-white px-5 text-base text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-400 dark:focus:ring-zinc-800"
        />
        <button
          type="submit"
          className="h-12 rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Rechercher
        </button>
      </Form>
    </search>
  );
}
