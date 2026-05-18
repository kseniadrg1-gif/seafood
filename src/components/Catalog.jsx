import React from "react";
import { products } from "../data/products";

export default function Catalog({ onAsk }) {
  return (
    <section id="catalog" className="section">
      <div className="container">
        <h2>Каталог</h2>
        <p className="section-lead">
          Один поставщик вместо пяти. Вся продукция живая.
        </p>

        <h3 className="category">🦪 Устрицы</h3>
        <div className="grid products">
          {products.oysters.map((p, i) => (
            <ProductCard key={i} {...p} onAsk={onAsk} />
          ))}
        </div>

        <h3 className="category">🐚 Гребешок / Краб</h3>
        <div className="grid products">
          {products.crabScallop.map((p, i) => (
            <ProductCard key={i} {...p} onAsk={onAsk} />
          ))}
        </div>

        <h3 className="category">✨ Деликатесы</h3>
        <div className="grid products">
          {products.delicates.map((p, i) => (
            <ProductCard key={i} {...p} onAsk={onAsk} />
          ))}
        </div>

        <div className="lab-note">
          ✅ Вся продукция с документами, ВСД, лабораторными испытаниями
        </div>
      </div>
    </section>
  );
}

const ProductCard = ({ name, desc, onAsk }) => (
  <div className="product-card">
    <div className="product-name">{name}</div>
    <p className="product-desc">{desc}</p>
    <button className="product-link" onClick={() => onAsk(name)}>
      Уточнить наличие / цену →
    </button>
  </div>
);
