import React, { useState } from "react";

export default function PriceForm() {
  const [form, setForm] = useState({ name: "", contact: "", comment: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", contact: "", comment: "" });
  };

  return (
    <section id="price-form" className="section form-section">
      <div className="container">
        <div className="form-card">
          <h2>Пришлём прайс</h2>
          <p className="form-sub">
            Оставьте контакт — ответим в течение 2 часов
          </p>
          {submitted ? (
            <div className="success">✅ Спасибо! Мы свяжемся с вами.</div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Имя"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="contact"
                placeholder="Телефон / Telegram"
                value={form.contact}
                onChange={handleChange}
                required
              />
              <textarea
                name="comment"
                rows="2"
                placeholder="Комментарий (какие позиции, объём)"
                value={form.comment}
                onChange={handleChange}
              />
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Получить прайс
                </button>
                <a
                  href="https://t.me/russian_pacific"
                  className="btn btn-outline"
                >
                  Telegram
                </a>
                <a href="https://wa.me/79000000000" className="btn btn-outline">
                  WhatsApp
                </a>
              </div>
              <p className="micro center">
                Конфиденциально. Отвечаем по Владивостоку.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
