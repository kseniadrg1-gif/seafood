import React from "react";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">RUSSIAN PACIFIC</div>
        <div className="header-links">
          <a href="#catalog">Каталог</a>
          <a href="#delivery">Доставка</a>
          <a href="#season">Сезоны</a>
          <a href="#price-form" className="btn btn-small">
            Прайс
          </a>
        </div>
      </div>
    </header>
  );
}
