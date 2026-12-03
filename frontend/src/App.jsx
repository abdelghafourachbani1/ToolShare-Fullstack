import { Navbar } from './components/navigation/Navbar'
import { SessionActions } from './components/navigation/SessionActions'
import { HomePage } from './pages/HomePage'

function App() {
  return (
    <>
      <Navbar>
        <SessionActions />
      </Navbar>
      <HomePage />
    </>
  )
}

export default App
