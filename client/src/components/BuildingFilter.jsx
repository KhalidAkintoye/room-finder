export default function BuildingFilter({ buildings, value, onChange, freeOnly, onFreeOnlyChange }) {
  return (
    <div className="filter-bar">
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All buildings</option>
        {buildings.map((b) => (
          <option key={b} value={b}>
            {b}
          </option>
        ))}
      </select>

      <label className="free-toggle">
        <input
          type="checkbox"
          checked={freeOnly}
          onChange={(e) => onFreeOnlyChange(e.target.checked)}
        />
        Show only free rooms
      </label>
    </div>
  );
}
