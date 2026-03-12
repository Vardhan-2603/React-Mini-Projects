import './App.css'
import RootLayout from './components/RootLayout'
import Home from './components/Home'
import ProductList from './components/ProductList'
import Product from './components/Product'
import Contact from './components/Contact'
import {createBrowserRouter,Navigate,RouterProvider} from 'react-router'
function App() {
  const routerObj =createBrowserRouter([
    {
      path:"/",
      element:<RootLayout/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"product",
          element:<Product/>
        },
        {
          path:"productlist",
          element:<ProductList/>
        },
        {
        path:"contact",
        element:<Contact/>
        }
      ]
    }
  ])
  return (
    <RouterProvider router={routerObj}/>
  )
}

export default App