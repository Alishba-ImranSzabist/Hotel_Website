import React from 'react'
import { Outlet } from "react-router-dom";
import NavbarComponent from './componenets/NavbarComponent'
import Footer from './componenets/Footer';

function AppLayout() {
  return (
    <div>
      
      <NavbarComponent/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default AppLayout
