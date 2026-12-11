function TicketFilters({ tickets, search, onSearchChange, statusFilter, onStatusFilterChange }) {
  
  const statuses = ["Tümü", "Açık", "İnceleniyor", "Çözüldü"];

  function countByStatus(status) {
    if (status === "Tümü") {
      return tickets.length;
    }
    return tickets.filter((ticket) => ticket.status === status).length;
  }

  return (
    <div className="filters">
      <input
        className="filters__search"
        type="search"
        placeholder="Talep başlığında ara..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <div className="filters__tabs">
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            className={status === statusFilter ? "filters__tab filters__tab--active" : "filters__tab"}
            onClick={() => onStatusFilterChange(status)}
          >
            {status} ({countByStatus(status)})
          </button>
        ))}
      </div>
    </div>
  );
}

export default TicketFilters;