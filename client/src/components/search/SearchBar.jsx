import { Search } from "lucide-react";

function SearchBar({ search, setSearch }) {
  return (
    <div className="relative w-full max-w-xl">
      <input
        type="text"
        placeholder="Search luxury fashion..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white outline-none focus:border-yellow-500"
      />

      <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-500" />
    </div>
  );
}

export default SearchBar;