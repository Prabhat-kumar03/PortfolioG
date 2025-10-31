import React from 'react'
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home'
import Schooling from './components/Schooling';
import Tools_n_tech from './components/tools_n_tech';
import Projects from './page/Projects';
import Contact from './page/Contact';
import About from './page/About';
import Footer from './components/footer';
function App() {
  return (
    <div className="min-h-screen bg-cover bg-[url(./assets/bg.jpg)]">
      <Navbar/>
      <Home/>
      <About/>
      <Schooling/>
      <Tools_n_tech/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  );
}
export default App
