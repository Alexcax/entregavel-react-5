import { NavLink } from 'react-router-dom'

function estilo({ isActive }) {
  return `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-white text-emerald-950' : 'text-emerald-100 hover:bg-emerald-800'}`
}

export default function NavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 bg-emerald-950 text-white">
      <nav aria-label="Navegação principal" className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4">
        <span className="font-bold">Trilhas</span>
        <div className="flex gap-1">
          <NavLink className={estilo} to="/" end>Início</NavLink>
          <NavLink className={estilo} to="/trilhas">Listagem</NavLink>
        </div>
      </nav>
    </header>
  )
}
