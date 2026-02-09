import { Link } from 'react-router-dom'

import products from '../data/products'

const HomePage = () => {
  const featuredKeys = products.keys.slice(0, 4)
  const featuredGames = products.games.slice(0, 4)

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-content">
          <h1>Цифровые ключи и игры за пару кликов</h1>
          <p>
            Мгновенная доставка, выгодные цены и надёжные продавцы. Пополняйте библиотеку игр без лишних сложностей,
            как на GGsell, но по-своему.
          </p>
          <div className="hero-actions">
            <Link to="/keys" className="btn-primary">
              Перейти в каталог ключей
            </Link>
            <Link to="/games" className="btn-outlined">
              Найти новую игру
            </Link>
          </div>
          <div className="hero-meta">
            <span>⏱ Мгновенная выдача ключей</span>
            <span>✅ Гарантия активации</span>
            <span>💳 Удобные способы оплаты</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Популярные ключи</h2>
          <Link to="/keys" className="link-more">
            Смотреть все
          </Link>
        </div>
        <div className="grid grid-4">
          {featuredKeys.map((item) => (
            <article key={item.id} className="product-card">
              <div className="product-tag">Ключ</div>
              <h3>{item.title}</h3>
              <p className="product-subtitle">{item.platform}</p>
              <p className="product-price">{item.price} ₽</p>
              <button type="button" className="btn-secondary">
                Купить
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Популярные игры</h2>
          <Link to="/games" className="link-more">
            Смотреть все
          </Link>
        </div>
        <div className="grid grid-4">
          {featuredGames.map((item) => (
            <article key={item.id} className="product-card">
              <div className="product-tag product-tag-green">Игра</div>
              <h3>{item.title}</h3>
              <p className="product-subtitle">{item.genre}</p>
              <p className="product-price">{item.price} ₽</p>
              <button type="button" className="btn-secondary">
                В корзину
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage

