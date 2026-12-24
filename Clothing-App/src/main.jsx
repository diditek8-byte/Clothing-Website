import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import About from './Pages/About.jsx'
import Shop from './Pages/Shop.jsx'
import ShopCategory from './Pages/ShopCategory.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ShopContextProvider from './Context/ShopContext.jsx'
import Product from './Pages/Product.jsx'
import Contact from './Pages/Contact.jsx'

const router = createBrowserRouter([
  {path: "/", element:<App />},
  {path: "/about", element:<About />},
  {path: "/shop", element: <Shop />},
  {path: "/shoes", element: <ShopCategory heading="Shoe Shop" category="shoes" />},
  {path: "/women", element: <ShopCategory heading="Women Shop" category="woman" />},
  {path: "/men", element: <ShopCategory heading="Men Shop" category="men" />},
  {path: "/product", element: <Product />},
  {path: "/product/:productId", element: <Product />},
  {path: "/contact", element: <Contact />},
],
{
    basename: '/Clothing-Website',
}
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShopContextProvider>
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    </ShopContextProvider>
  </StrictMode>,
)
