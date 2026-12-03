import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/navigation/Navbar'
import { SessionActions } from '../components/navigation/SessionActions'

export function PublicLayout() {
  return (
    <>
      <Navbar>
        <SessionActions showSpaceLink />
      </Navbar>
      <Outlet />
    </>
  )
}
