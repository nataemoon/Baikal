import products from '../data/products'

const KeysCatalogPage = () => {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Каталог цифровых ключей</h1>
        <p>Выберите нужную площадку и игру, моментально получите ключ после оплаты.</p>
      </header>

      <div className="filters">
        <select className="input">
          <option>Все платформы</option>
          <option>Steam</option>
          <option>EA App</option>
          <option>Ubisoft Connect</option>
        </select>
        <select className="input">
          <option>Сортировать по: популярности</option>
          <option>Сортировать по: цене (дешевле)</option>
          <option>Сортировать по: цене (дороже)</option>
        </select>
      </div>

      <div className="grid grid-3">
        {products.keys.map((item) => (
          <article key={item.id} className="product-card">
            <div className="product-tag">Ключ</div>
            <h3>{item.title}</h3>
            <p className="product-subtitle">{item.platform}</p>
            <p className="product-price">{item.price} ₽</p>
            <button type="button" className="btn-primary">
              Купить
            </button>
          </article>
        ))}
      </div>
    </div>
  )
}

export default KeysCatalogPage

