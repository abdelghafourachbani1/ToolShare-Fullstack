import { Route, Routes } from 'react-router-dom'
import { AdminLayout } from './layouts/AdminLayout'
import { ClientLayout } from './layouts/ClientLayout'
import { ManagerLayout } from './layouts/ManagerLayout'
import { PublicLayout } from './layouts/PublicLayout'
import { AdminReservationPage } from './pages/admin/AdminReservationPage'
import { AdminReservationsPage } from './pages/admin/AdminReservationsPage'
import { AdminStoresPage } from './pages/admin/AdminStoresPage'
import { AdminUsersPage } from './pages/admin/AdminUsersPage'
import { MyReservationPage } from './pages/client/MyReservationPage'
import { MyReservationsPage } from './pages/client/MyReservationsPage'
import { StoreDetailPage } from './pages/client/StoreDetailPage'
import { StoresPage } from './pages/client/StoresPage'
import { ToolDetailPage } from './pages/client/ToolDetailPage'
import { ToolsPage } from './pages/client/ToolsPage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { ManagerDashboardPage } from './pages/manager/ManagerDashboardPage'
import { ManagerReservationPage } from './pages/manager/ManagerReservationPage'
import { ManagerReservationsPage } from './pages/manager/ManagerReservationsPage'
import { ManagerToolsPage } from './pages/manager/ManagerToolsPage'
import { RegisterPage } from './pages/RegisterPage'
import { ForbiddenPage, NotFoundPage } from './pages/StatusPage'
import { GuestRoute } from './routes/GuestRoute'
import { PrivateRoute } from './routes/PrivateRoute'
import { RoleRoute } from './routes/RoleRoute'
import { ROLES } from './utils/roles'

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route element={<GuestRoute />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>
        <Route path="403" element={<ForbiddenPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route element={<RoleRoute role={ROLES.CLIENT} />}>
          <Route element={<ClientLayout />}>
            <Route path="stores" element={<StoresPage />} />
            <Route path="stores/:id" element={<StoreDetailPage />} />
            <Route path="tools" element={<ToolsPage />} />
            <Route path="tools/:id" element={<ToolDetailPage />} />
            <Route path="reservations" element={<MyReservationsPage />} />
            <Route path="reservations/:id" element={<MyReservationPage />} />
          </Route>
        </Route>

        <Route path="manager" element={<RoleRoute role={ROLES.MANAGER} />}>
          <Route element={<ManagerLayout />}>
            <Route index element={<ManagerDashboardPage />} />
            <Route path="reservations" element={<ManagerReservationsPage />} />
            <Route path="reservations/:id" element={<ManagerReservationPage />} />
            <Route path="tools" element={<ManagerToolsPage />} />
          </Route>
        </Route>

        <Route path="admin" element={<RoleRoute role={ROLES.ADMIN} />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminReservationsPage />} />
            <Route path="reservations/:id" element={<AdminReservationPage />} />
            <Route path="stores" element={<AdminStoresPage />} />
            <Route path="users" element={<AdminUsersPage />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  )
}

export default App
