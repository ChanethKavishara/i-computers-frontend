import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/homePage.jsx'
import AdminPage from './pages/adminPage.jsx'
import TestPage from './pages/textPage.jsx'
import LoginPage from './pages/loginPage.jsx'

function App() {


  return (
      
        <div className='w-full h-screen flex justify-center items-center relative bg-primary text-secondary'>
          <Routes>
            <Route path='/' element = {<HomePage/>}/>
            <Route path='/admin/*' element = {<AdminPage/>}/>
            <Route path='/test' element = {<TestPage/>}/>
            <Route path='/login' element = {<LoginPage/>}/>
          </Routes>

        </div>
        
  )
}

export default App
