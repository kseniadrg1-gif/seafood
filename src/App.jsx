import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Delivery from "./components/Delivery";
import Solutions from "./components/Solutions";
import SeasonCalendar from "./components/SeasonCalendar";
import PriceForm from "./components/PriceForm";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const scrollToForm = (productName) => {
    const form = document.getElementById("price-form");
    if (form) {
      const commentField = document.querySelector("#price-form textarea");
      if (commentField) commentField.value = `Интересует: ${productName}`;
      form.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="app">
      <Header />
      <Hero />
      <Catalog onAsk={scrollToForm} />
      <Delivery />
      <Solutions />
      <SeasonCalendar />
      <PriceForm />
      <Footer />
    </div>
  );
}

export default App;

// src/
// ├── components/
// │   ├── Header.jsx        (шапка)
// │   ├── Hero.jsx          (главный экран)
// │   ├── Catalog.jsx       (каталог продуктов)
// │   ├── Delivery.jsx      (оплата и доставка)
// │   ├── Solutions.jsx     (решения проблем)
// │   ├── SeasonCalendar.jsx(календарь сезонов)
// │   ├── PriceForm.jsx     (форма + кнопки)
// │   └── Footer.jsx        (подвал)
// ├── data/
// │   └── products.js       (все товары)
// ├── App.jsx
// ├── App.css
// └── main.jsx
