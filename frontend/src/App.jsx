import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/Dashboard'
import Register from './pages/Register' 
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Chatbot from './components/Chatbot'

const App = () => {
  
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar/>

      <div className="flex flex-1">
        <Sidebar/>
        <Routes>
          <Route path="/" element={<DashBoard/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/students" element={<Students/>}/>
          <Route path="/settings" element={<Settings/>}/>
          <Route path="/Register" element = {<Register/>}/>
          <Route path="/crash" element={<crash/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/chatbot' element={<Chatbot/>}/>
        </Routes>
        {/* <Counter/> */}
        
      </div>
      <Footer/>
      {/* <Login/>
      <UserInput/>  */}
    </div>
  )
}

export default App