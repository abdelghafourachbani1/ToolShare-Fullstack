import { Route, Routes } from 'react-router-dom'
import { Navbar } from './components/navigation/Navbar'
import { SessionActions } from './components/navigation/SessionActions'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'

function App() {
  return (
    <>
      <Navbar>
        <SessionActions />
      </Navbar>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  )
}

export default App
