import products from '../data/products'

const GamesCatalogPage = () => {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Каталог игр</h1>
        <p>Подборка популярных и новых игр. Выберите игру и получите доступ в пару кликов.</p>
      </header>

      <div className="filters">
        <select className="input">
          <option>Все жанры</option>
          <option>RPG</option>
          <option>Action</option>
          <option>Шутеры</option>
          <option>Спорт</option>
        </select>
        <select className="input">
          <option>Сортировать по: популярности</option>
          <option>Сортировать по: цене (дешевле)</option>
          <option>Сортировать по: цене (дороже)</option>
        </select>
      </div>

      <div className="grid grid-3">
        {products.games.map((item) => (
          <article key={item.id} className="product-card">
            <div className="product-tag product-tag-green">Игра</div>
            <h3>{item.title}</h3>
            <p className="product-subtitle">{item.genre}</p>
            <p className="product-price">{item.price ? `${item.price} ₽` : 'Бесплатно'}</p>
            <button type="button" className="btn-primary">
              Подробнее
            </button>
          </article>
        ))}
      </div>
    </div>
  )
}

export default GamesCatalogPage

