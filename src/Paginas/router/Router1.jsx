import { Routes, Route } from "react-router-dom"
import Login from "../Login"
import Recuperacion from "../Recuperacion"
import Router2 from "./Router2"
const Router1 = () => {
  return (
    <div>
      <>
      <Routes>
        <Route path="/login"   element={<Login/>}/>
        <Route path="/recuperacion"   element={<Recuperacion/>}/>
        <Route path="/*"   element={<Router2/>}/>
      </Routes>
      </>
    </div>
  )
}

export default Router1
