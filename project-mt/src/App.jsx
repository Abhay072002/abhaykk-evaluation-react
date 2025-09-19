
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router,Route,Routes, Outlet} from "react-router-dom"
import RootLayout from './layout/RootLayout';
import MiniLayout from './layout/MiniLayout';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
 import { ToastContainer } from 'react-toastify';
import User from './pages/User';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Offers from './pages/Offers';
function App() {

  return (
    <>
   <Router>
    <ToastContainer
position="top-right"
autoClose={3000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
/>
   <Routes>
    <Route path='/' element={<RootLayout><Outlet/></RootLayout>}>
    <Route path='/' element={<Home/>} />
    <Route path='/about' element={<About/>} />
    <Route path='/offers' element={<Offers/>} />
    <Route path='/cart' element={<Cart/>} />
    <Route path='/dashboard' element={<Dashboard/>} />

    </Route>

    <Route element={<MiniLayout><Outlet/></MiniLayout>}>
    <Route path='/login' element={<Login/>} />
    <Route path='/register' element={<Register/>} />
    <Route path='/user' element={<User/>} />
    </Route>

    
   </Routes>
   </Router>
    </>
  )
}

export default App
