// Search box + category dropdown. The parent (Home) keeps the state.
export default function SearchFilter({ search, onSearchChange, category, onCategoryChange, categories }) {
  return (
    <div className="row g-2 mb-4">
      <div className="col-md-8">
        <input
          type="text"
          className="form-control"
          placeholder="Search products..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="col-md-4">
        <select
          className="form-select"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
