function TicketCard({ ticket }) {
  const priorityClass = {
    Düşük: "tag--low",
    Orta: "tag--medium",
    Acil: "tag--high",
  };
  return (
    <article className="ticket">
      <h3 className="ticket__title">{ticket.title}</h3>

      <div className="ticket__tags">
        <span className="tag">{ticket.category}</span>
        {ticket.orderNumber && <span className="tag">{ticket.orderNumber}</span>}
        <span className={`tag ${priorityClass[ticket.priority]}`}>{ticket.priority}</span>
      </div>

      <p className="ticket__meta">
        Oluşturulma: {ticket.createdAt} • ID: #{ticket.id} • Durum: {ticket.status}
      </p>
    </article>
  );
}

export default TicketCard;