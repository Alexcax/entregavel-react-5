import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Listagem from './pages/Listagem'
import Detalhes from './pages/Detalhes'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="trilhas" element={<Listagem />} />
          <Route path="trilhas/:id" element={<Detalhes />} />
          <Route path="*" element={<><h1 className="mb-3 text-3xl font-bold">Página não encontrada</h1><Link className="underline" to="/">Voltar ao início</Link></>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
