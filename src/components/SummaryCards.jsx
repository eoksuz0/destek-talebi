function SummaryCards({ total, open, urgent }) {
  const cards = [
    { title: "Toplam Talep", value: total, text: "Toplam açılan talep" },
    { title: "Açık Talep", value: open, text: "Bekleyen / aktif" },
    { title: "Acil Talep", value: urgent, text: "Yüksek öncelikli" },
  ];

  return (
    <section className="summary">
      {cards.map((card) => (
        <article className="summary-card" key={card.title}>
          <h2 className="summary-card__title">{card.title}</h2>
          <p className="summary-card__value">{card.value}</p>
          <p className="summary-card__text">{card.text}</p>
        </article>
      ))}
    </section>
  );
}

export default SummaryCards;