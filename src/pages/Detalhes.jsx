import { Link, useParams } from 'react-router-dom'
import { trilhas } from '../trilhas'

export default function Detalhes() {
  const { id } = useParams()
  const trilha = trilhas.find((item) => item.id === id)

  return (
    <article className="space-y-3 rounded-xl bg-white p-6">
      <h1 className="text-3xl font-bold">{trilha ? trilha.nome : 'Trilha não encontrada'}</h1>
      <p className="break-all text-sm text-slate-600">ID da trilha: {id}</p>
      {trilha && <p>{trilha.distancia} · {trilha.nivel}</p>}
      {trilha && <p>{trilha.descricao}</p>}
      <Link to="/trilhas" className="inline-block font-semibold text-emerald-800 underline">Voltar à listagem</Link>
    </article>
  )
}
