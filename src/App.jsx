import { useState } from "react";
import SummaryCards from "./components/SummaryCards";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";

function App() {
  const [tickets, setTickets] = useState([]);
    function addTicket(data) {
    const newTicket = {
      ...data,
      id: Date.now().toString(),
      status: "Açık",
      createdAt: new Date().toLocaleString("tr-TR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setTickets([newTicket, ...tickets]);
  }

  function updateStatus(id, newStatus) {
    setTickets(
      tickets.map((ticket) =>
        ticket.id === id ? { ...ticket, status: newStatus } : ticket
      )
    );
  }

  function deleteTicket(id) {
    setTickets(tickets.filter((ticket) => ticket.id !== id));
  }

  const totalCount = tickets.length;
  const openCount = tickets.filter((ticket) => ticket.status === "Açık").length;
  const urgentCount = tickets.filter((ticket) => ticket.priority === "Acil").length;
  return (
    <main className="page">
      <header className="header">
        <h1 className="header__title">Destek Talebi Yönetim Paneli</h1>
        <p className="header__subtitle">Müşteri Destek Yönetimi</p>
      </header>

      <SummaryCards total={totalCount} open={openCount} urgent={urgentCount} />

      <div className="layout">
        <section className="panel">
          <TicketForm onAdd={addTicket} />
        </section>
        <section className="panel">
          <TicketList tickets={tickets} onStatusChange={updateStatus} onDelete={deleteTicket} />
        </section>
      </div>
    </main>
  );
}

export default App;