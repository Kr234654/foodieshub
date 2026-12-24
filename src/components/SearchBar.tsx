interface Props { search: string; setSearch: (s: string) => void }

function SearchBar({ search, setSearch }: Props) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search biryani, pizza, momos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button>Search</button>
    </div>
  );
}
export default SearchBar;
