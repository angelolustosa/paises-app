import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import '@mantine/core/styles.css';
import Favorites from './pages/Favorites.jsx'
import Home from './pages/Home.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // 👈 layout
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'favorites',
        element: <Favorites />
      }
    ]
  }
])
    

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
