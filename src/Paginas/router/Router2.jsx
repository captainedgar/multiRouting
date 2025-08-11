import React from 'react'
import Pagina1 from '../Pagina1'
import Pagina2 from '../Pagina2'
import Pagina3 from '../Pagina3'
import NavBar from '../navbar/NavBar'
import { Routes, Route, Navigate } from 'react-router-dom';


const Router2 = () => {
  return (
    <>
    <NavBar/>
    <Routes>
        <Route path="pagina1" element={<Pagina1/>} />
        <Route path="pagina2" element={<Pagina2/>} />
        <Route path="pagina3" element={<Pagina3/>} />
        <Route path="/" element={<Navigate to="pagina1"/>} />
    </Routes>
    </>
  )
}

export default Router2
