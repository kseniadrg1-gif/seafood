import React from "react";

export default function Delivery() {
  return (
    <section id="delivery" className="section light">
      <div className="container">
        <h2>Оплата и доставка</h2>
        <div className="steps">
          <div className="step">
            <span>1</span> Заявка
          </div>
          <div className="step">
            <span>2</span> Подтверждение
          </div>
          <div className="step">
            <span>3</span> Отправка
          </div>
          <div className="step">
            <span>4</span> Получение
          </div>
        </div>
        <div className="info-grid">
          <div className="info-card">
            <strong>💳 100% предоплата</strong>
            <br />
            по счёту
          </div>
          <div className="info-card">
            <strong>📄 Полный пакет документов</strong>
            <br />
            УПД, ВСД в Меркурии
          </div>
          <div className="info-card">
            <strong>📦 От 10 кг</strong>
            <br />
            по позиции
          </div>
        </div>
      </div>
    </section>
  );
}
