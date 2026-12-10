import { Link } from 'react-router-dom'
import { trilhas } from '../trilhas'

export default function Listagem() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Trilhas disponíveis</h1>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trilhas.map((trilha) => (
          <li key={trilha.id} className="rounded-xl bg-white p-5 shadow-sm">
            <h2 className="text-xl font-semibold">{trilha.nome}</h2>
            <p className="mb-4 mt-2">{trilha.distancia} · {trilha.nivel}</p>
            <Link to={`/trilhas/${trilha.id}`} aria-label={`Ver detalhes de ${trilha.nome}`} className="font-semibold text-emerald-800 underline">Ver detalhes</Link>
          </li>
        ))}
      </ul>
    </>
  )
}
