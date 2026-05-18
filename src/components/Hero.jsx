import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>
          Живые морепродукты <br />с Дальнего Востока
        </h1>
        <p className="hero-text">
          Устрицы, гребешок, краб, трепанг, морской ёж и редкие моллюски —
          живыми, прямо из вод Тихого океана. Работаем напрямую с
          производителями.
        </p>
        <div className="hero-stats">
          <div>
            <strong>24 ч</strong> от воды до кухни
          </div>
          <div>
            <strong>20+</strong> позиций
          </div>
          <div>
            <strong>от 10 кг</strong> мин. заказ
          </div>
        </div>
        <a href="#price-form" className="btn btn-primary">
          Получить прайс
        </a>
        <p className="micro">Отвечаем в течение 2 часов по Владивостоку</p>
      </div>
    </section>
  );
}
