import React from 'react'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './page/auth/LoginPage'
import IntroPage from './page/auth/IntroPage'
import RegisterPage from './page/auth/RegisterPage'
import Home from './page/dashboard/Home'


const App = () => {

const isLogin = localStorage.getItem('isLogin') === "true";

if(isLogin) {
  return(
    <Routes>
      <Route path='/Home' element= {<Home/>} />
    </Routes>
  )
}

  return (
    <Routes>
      <Route path='/' element={ <IntroPage/> } />
      <Route path='/login' element={ <LoginPage/> } />
      <Route path='/register' element={ <RegisterPage/> } />
    </Routes>
  )
}

export default App