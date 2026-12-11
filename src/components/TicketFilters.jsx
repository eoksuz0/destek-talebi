function TicketFilters({ search, onSearchChange }) {
  return (
    <div className="filters">
      <input
        className="filters__search"
        type="search"
        placeholder="Talep başlığında ara..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

export default TicketFilters;