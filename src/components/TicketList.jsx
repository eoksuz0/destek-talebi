import TicketCard from "./TicketCard";

function TicketList({ tickets, onStatusChange, onDelete }) {
  return (
    <div className="ticket-list">
      {tickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} onStatusChange={onStatusChange} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default TicketList;