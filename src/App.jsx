import SummaryCards from "./components/SummaryCards";

function App() {
  return (
    <main>
      <h1>Destek Talebi Yönetim Paneli</h1>
      <SummaryCards total={12} open={5} urgent={3} />
    </main>
  );
}

export default App;