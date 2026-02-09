const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} GGKeyStore. Все права защищены.</span>
        <span className="footer-subtext">Сервис продажи цифровых ключей и игр.</span>
      </div>
    </footer>
  )
}

export default Footer

