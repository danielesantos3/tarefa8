import './App.css'
import { Routes, Route } from 'react-router-dom';
import Home from './components/pages/Home';
import Empresa from './components/pages/Empresa';
import Contato from './components/pages/Contato';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';

 
function App(){
  return(
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/empresa" element={<Empresa />}/>
      <Route path="/contato " element={<Contato />}/>
    </Routes>
    <Footer />
    </>
  )
}
 
export default App
 