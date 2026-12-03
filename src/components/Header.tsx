import { WA } from "../data/content"

export function Header() {
  return (
    <header className="site-header">
      <a href="#topo" className="brand" aria-label="Costa Dourada, início">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5S5.5 9.4 5.5 14a6.5 6.5 0 0 0 13 0C18.5 9.4 12 2.5 12 2.5z" />
        </svg>
        Costa Dourada
      </a>
      <nav className="nav" aria-label="Principal">
        <a href="#fonte">A fonte</a>
        <a href="#jornada">Jornada</a>
        <a href="#produtos">Produtos</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="btn btn-primary btn-sm" href={WA} data-wa="geral">
        Pedir no WhatsApp
      </a>
    </header>
  )
}
