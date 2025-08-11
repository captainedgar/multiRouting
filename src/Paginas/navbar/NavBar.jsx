import React from 'react'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
   <>
   <nav>
    <NavLink to='pagina1'> Pagina 1</NavLink>
    <NavLink to='pagina2'> Pagina 2</NavLink>
    <NavLink to='pagina3'> Pagina 3</NavLink>
    <button>LogOut</button>
    


   </nav>
   
   </>
  )
}

export default NavBar
