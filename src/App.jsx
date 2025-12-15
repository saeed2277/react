import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './homePage/Home.jsx';
import About from './aboutPage/About.jsx';
import Contact from './contactPage/Contact.jsx';
import Portfolio from './portfolioPage/Portfolio.jsx';
import Navbar from './components/navbar/Navbar.jsx';
import Footer from './components/footer/Footer.jsx';

function App() {

  return (
    <>
   
<BrowserRouter>
  <Navbar />
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/portfolio" element={<Portfolio/>}/>
    <Route path="/contact" element={<Contact/>}/>
  </Routes>
</BrowserRouter>
  <Footer />
    </>
  )
}

export default App
