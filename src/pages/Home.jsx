import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="rounded-2xl bg-emerald-900 p-7 text-white sm:p-12">
      <h1 className="text-4xl font-bold">Catálogo de trilhas</h1>
      <p className="mt-4 max-w-lg text-emerald-50">Compare a distância e a dificuldade de três percursos fictícios.</p>
      <Link to="/trilhas" className="mt-6 inline-block rounded-lg bg-white px-4 py-2 font-semibold text-emerald-950">Ver trilhas</Link>
    </section>
  )
}
