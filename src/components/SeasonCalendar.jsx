import React from "react";

export default function SeasonCalendar() {
  const seasons = [
    {
      product: "Устрица Хасанская",
      season: "Октябрь – Апрель",
      note: "Май–август вкус слабее",
    },
    {
      product: "Устрица Ромаринка",
      season: "Октябрь – Апрель",
      note: "летом уточняйте",
    },
    { product: "Гребешок", season: "Круглый год", note: "—" },
    {
      product: "Краб камчатский",
      season: "Апрель–июнь, октябрь–декабрь",
      note: "линька июль–сентябрь",
    },
    {
      product: "Морской ёж",
      season: "Ноябрь – Март",
      note: "вне сезона не поставляем",
    },
    { product: "Трепанг", season: "Круглый год", note: "—" },
  ];

  return (
    <section id="season" className="section light">
      <div className="container">
        <h2>Сезонный календарь</h2>
        <table className="season-table">
          <thead>
            <tr>
              <th>Продукт</th>
              <th>Сезон</th>
              <th>Примечание</th>
            </tr>
          </thead>
          <tbody>
            {seasons.map((s, i) => (
              <tr key={i}>
                <td>{s.product}</td>
                <td>
                  <span
                    className={
                      s.season === "Круглый год"
                        ? "season-badge year"
                        : "season-badge"
                    }
                  >
                    {s.season}
                  </span>
                </td>
                <td>{s.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
