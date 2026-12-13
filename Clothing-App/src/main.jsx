import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import About from './Pages/About.jsx'
import Shop from './Pages/Shop.jsx'
import Shoes from './Pages/Shoes.jsx'
import Women from './Pages/Women.jsx'
import Men from './Pages/Men.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {path: "/", element:<App />},
  {path: "/about", element:<About />},
  {path: "/shop", element: <Shop />},
  {path: "/shoes", element: <Shoes />},
  {path: "/women", element: <Women />},
  {path: "/men", element: <Men />},
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
