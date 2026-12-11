function TicketCard({ ticket, onStatusChange }) {
  const priorityClass = {
    Düşük: "tag--low",
    Orta: "tag--medium",
    Acil: "tag--high",
  };
  return (
    <article className="ticket">
      <div className="ticket__header">
        <h3 className="ticket__title">{ticket.title}</h3>

        <select
          className="ticket__status"
          value={ticket.status}
          onChange={(event) => onStatusChange(ticket.id, event.target.value)}
        >
          <option value="Açık">Durum: Açık</option>
          <option value="İnceleniyor">Durum: İnceleniyor</option>
          <option value="Çözüldü">Durum: Çözüldü</option>
        </select>
      </div>

      <div className="ticket__tags">
        <span className="tag">{ticket.category}</span>
        {ticket.orderNumber && <span className="tag">{ticket.orderNumber}</span>}
        <span className={`tag ${priorityClass[ticket.priority]}`}>{ticket.priority}</span>
      </div>

      <p className="ticket__meta">
        Oluşturulma: {ticket.createdAt} • ID: #{ticket.id} 
      </p>
    </article>
  );
}

export default TicketCard;