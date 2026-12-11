import SummaryCards from "./components/SummaryCards";
import TicketForm from "./components/TicketForm";

function App() {
    function addTicket(data) {
    console.log(data);
  }
  return (
    <main className="page">
      <header className="header">
        <h1 className="header__title">Destek Talebi Yönetim Paneli</h1>
        <p className="header__subtitle">Müşteri Destek Yönetimi</p>
      </header>

      <SummaryCards total={12} open={5} urgent={3} />

      <div className="layout">
        <section className="panel">
          <TicketForm onAdd={addTicket} />
        </section>
        <section className="panel">Talep listesi buraya gelecek</section>
      </div>
    </main>
  );
}

export default App;