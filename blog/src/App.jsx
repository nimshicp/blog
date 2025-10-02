import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './Home'
import Login from './Login'
import Registration from './Registration'
import Notfound from './Notfound'

function App() {
  
 const router = createBrowserRouter([
  {
    path:'/',element:<Registration/>
  },
 { path:'/login' ,element:<Login/>},
 {
path:'/home',element:<Home/>
 },
 {
  path:'*',element:<Notfound/>
 }

 ])


  return (
    <>
     <RouterProvider router={router}/>
    </>
  )
}

export default App
