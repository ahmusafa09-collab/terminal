import React from 'react'
import { Route, Routes } from 'react-router-dom'
import DashboardLayout from './Layouts/DashboardLayout'
import Home from './page/Home'
import Profil from './page/Profil'
import Product from './page/Product'

const App = () => {
  return (
    <Routes>
      <Route element={ <DashboardLayout/> }>
        <Route path='/' element={ <Home/>}/>
        <Route path='/product' element={ <Product/>}/>
        <Route path='/profile' element={ <Profil/>}/>
        <Route path='*' element={<h1>404</h1>}/>
      </Route>
    </Routes>
  )
}

export default App
