import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'

export default function Layout() {
  return (
    <>
      <NavBar />
      <main className="mx-auto max-w-5xl px-5 pb-10 pt-24"><Outlet /></main>
    </>
  )
}
