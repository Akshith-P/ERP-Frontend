import { Routes, Route } from 'react-router-dom'
import RootRedirect from '@/auth/components/RootRedirect'
import LoginPage from '@/auth/pages/LoginPage'
import Unauthorized from '@/auth/pages/Unauthorized'
import ProtectedRoute from '@/auth/components/ProtectedRoute'
import { ROLES } from '@/auth/constants/roles'
import AppLayout from './layout/AppLayout'
import NotFound from './auth/pages/NotFound'
import ProfilePage from '@/profile/pages/ProfilePage'
import EditProfilePage from '@/profile/pages/EditProfilePage'
import EmployeesPage from './employees/pages/EmployeesPage'
import CreateEmployeePage from '@/employees/pages/CreateEmployeePage'
import EditEmployeePage from '@/employees/pages/EditEmployeePage'
import EmployeeViewPage from './employees/pages/EmployeeViewPage'
import ProjectPage from './projects/pages/ProjectPage'
import CreateProjectPage from './projects/pages/CreateProjectPage'
import ProjectDetailPage from './projects/pages/ProjectDetailPage'
import BudgetPage from './budgets/pages/BudgetPage'
import BudgetDetailPage from './budgets/pages/BudgetDetailPage'
import InvoicesPage from './invoices/pages/InvoicesPage'
import InvoicesViewPage from './invoices/pages/InvoicesViewPage'

export default function App () {
  return (
    <Routes>
      <Route path='/' element={<RootRedirect />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='*' element={<NotFound />} />

      <Route
        path='/profile'
        element={
          <ProtectedRoute allowedRoles={['*']}>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ProfilePage />} />
        <Route path='edit' element={<EditProfilePage />} />
      </Route>

      <Route
        path='/unauthorized'
        element={
          <ProtectedRoute allowedRoles={['*']}>
            <Unauthorized />
          </ProtectedRoute>
        }
      />

      <Route
        path='/hr'
        element={
          <ProtectedRoute allowedRoles={ROLES.HR}>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path='employees' element={<EmployeesPage />} />
        <Route path='employees/create' element={<CreateEmployeePage />} />
        <Route
          path='employees/:employeeId/edit'
          element={<EditEmployeePage />}
        />
        <Route path='employees/:employeeId/view' element={<EmployeeViewPage />} />
        
        <Route path='projects' element={<ProjectPage />} />
        <Route path='projects/create' element={<CreateProjectPage />} />
        <Route path='projects/view' element={<ProjectDetailPage />} />

        <Route path='budgets' element={<BudgetPage />} />
        <Route path='budgets/view' element={<BudgetDetailPage />} />

        <Route path='invoices' element={<InvoicesPage />} />
        <Route path='invoices/view' element={<InvoicesViewPage />} />
      </Route>

      <Route
        path='/pm'
        element={
          <ProtectedRoute allowedRoles={ROLES.PM}>
            <AppLayout />
          </ProtectedRoute>
        }
      />

      <Route
        path='/dev'
        element={
          <ProtectedRoute allowedRoles={ROLES.DEV}>
            <AppLayout />
          </ProtectedRoute>
        }
      />

      <Route
        path='/management'
        element={
          <ProtectedRoute allowedRoles={ROLES.MANAGEMENT}>
            <AppLayout />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
