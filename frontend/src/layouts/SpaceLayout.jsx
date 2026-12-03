import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/navigation/Navbar'
import { SessionActions } from '../components/navigation/SessionActions'
import { Sidebar } from '../components/navigation/Sidebar'

// Structure commune des trois espaces. L'état du menu est partagé par la navbar et la sidebar.
export function SpaceLayout({ title, homePath, links }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <Navbar
        homePath={homePath}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        <SessionActions />
      </Navbar>
      <div className="space">
        <Sidebar title={title} links={links} isOpen={isMenuOpen} onNavigate={() => setIsMenuOpen(false)} />
        <main className="page">
          <Outlet />
        </main>
      </div>
    </>
  )
}
