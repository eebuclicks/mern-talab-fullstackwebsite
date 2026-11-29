import { createBrowserRouter } from 'react-router'
import App from '@/App'
import { GuestOnly, RequireAuth } from '@/components/RouteGuards'
import Home from '@/pages/Home'
import Menu from '@/pages/Menu'
import NotFound from '@/pages/NotFound'
import AuthLayout from '@/pages/auth/AuthLayout'
import Login from '@/pages/auth/Login'
import Signup from '@/pages/auth/Signup'

export const router = createBrowserRouter([
  {
    // Full-screen auth pages, outside the main navbar layout
    element: <GuestOnly />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: 'login', element: <Login /> },
          { path: 'signup', element: <Signup /> },
        ],
      },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/',
        element: <App />,
        children: [
          { index: true, element: <Home /> },
          { path: 'menu', element: <Menu /> },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
])
