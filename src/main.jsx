import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './login.css' 
// import {LoginPage,Navbar,Homepage}from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import {Ecom} from './App.jsx'
import {Authcontextprovider} from './services/context/AuthContext'
import { Home } from './Home.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Authcontextprovider>
    {/* <Ecom></Ecom>   */}
    <Home></Home>
  </Authcontextprovider>
  </BrowserRouter>

)
