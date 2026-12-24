interface Props { categories: string[]; active: string; setActive: (c: string) => void }

function CategoryFilter({ categories, active, setActive }: Props) {
  return (
    <div className="category-bar">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`cat-pill ${active === cat ? "active" : ""}`}
          onClick={() => setActive(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
export default CategoryFilter;
