import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import './index.css'

import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Inventory from './pages/Inventory'
import DailyLogs from './pages/DailyLogs'
import Approvals from './pages/Approvals'
import Reports from './pages/Reports'
import Settings from './pages/Settings'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'projects', element: <Projects /> },
      { path: 'inventory', element: <Inventory /> },
      { path: 'daily-logs', element: <DailyLogs /> },
      { path: 'approvals', element: <Approvals /> },
      { path: 'reports', element: <Reports /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
