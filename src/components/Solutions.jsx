import React from "react";

export default function Solutions() {
  const solutions = [
    {
      icon: "📈",
      title: "Непредсказуемые цены",
      text: "Предупреждаем об изменении за 2 недели",
    },
    {
      icon: "📆",
      title: "Сложно планировать меню",
      text: "Ведём сезонный календарь",
    },
    {
      icon: "🔄",
      title: "5–7 поставщиков",
      text: "Закрываем всё в одном заказе",
    },
    {
      icon: "📵",
      title: "Поставщик не отвечает",
      text: "Обратная связь за 2 часа",
    },
    { icon: "⚠️", title: "Нет документов", text: "УПД + ВСД на каждую партию" },
    {
      icon: "🍽",
      title: "Все меню одинаковые",
      text: "Редкие позиции в наличии",
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <h2>С чем мы помогаем справиться</h2>
        <div className="solutions-grid">
          {solutions.map((s, i) => (
            <div key={i} className="solution-card">
              <div className="solution-icon">{s.icon}</div>
              <strong>{s.title}</strong>
              <br />
              {s.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
