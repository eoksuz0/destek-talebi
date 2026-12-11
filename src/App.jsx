import { useState, useEffect } from "react";
import EmptyState from "./components/EmptyState";
import TicketFilters from "./components/TicketFilters";
import SummaryCards from "./components/SummaryCards";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";

function App() {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tümü");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const savedTickets = localStorage.getItem("tickets");

      if (savedTickets) {
        setTickets(JSON.parse(savedTickets));
      }

      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets, isLoading]);
  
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

  function clearFilters() {
    setSearch("");
    setStatusFilter("Tümü");
  }

  const totalCount = tickets.length;
  const openCount = tickets.filter((ticket) => ticket.status === "Açık").length;
  const urgentCount = tickets.filter((ticket) => ticket.priority === "Acil").length;
  const visibleTickets = tickets
    .filter((ticket) => statusFilter === "Tümü" || ticket.status === statusFilter)
    .filter((ticket) => ticket.title.toLowerCase().includes(search.toLowerCase()));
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
          <TicketFilters
            tickets={tickets}
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
          />
          {isLoading ? (
            <div className="loading">
              <span className="loading__spinner"></span>
              <p>Talepler yükleniyor...</p>
            </div>
          ) : tickets.length === 0 ? (
            <EmptyState
              title="Henüz destek talebi yok"
              text="Soldaki formdan ilk talebi oluşturabilirsiniz."
            />
          ) : visibleTickets.length === 0 ? (
            <EmptyState
              title="Arama kriterlerinize uygun destek talebi bulunamadı"
              text="Farklı bir anahtar kelime deneyin veya filtreleri sıfırlayın."
              buttonText="Filtreleri Temizle"
              onButtonClick={clearFilters}
            />
          ) : (
            <TicketList tickets={visibleTickets} onStatusChange={updateStatus} onDelete={deleteTicket} />
          )}
        </section>
      </div>
    </main>
  );
}

export default App;