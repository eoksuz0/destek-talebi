import TicketCard from "./TicketCard";

function TicketList({ tickets, onStatusChange }) {
  return (
    <div className="ticket-list">
      {tickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} onStatusChange={onStatusChange} />
      ))}
    </div>
  );
}

export default TicketList;