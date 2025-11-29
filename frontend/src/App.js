import Header from "./components/Header"
import Hero from "./components/Hero"  
import ServicesSection from "./components/ServicesSection"
import WhyChooseUs from "./components/WhyChooseUs"
import AboutSection from "./components/AboutSection"
import Footer from "./components/Footer"
import AdminPanel from "./components/AdminPanel"
import "./index.css"

function App() {
  // Detectar si estamos en /admin
  if (window.location.pathname === '/admin') {
    return <AdminPanel />
  }

  return (
    <div className="App">
      <Header />
      <Hero />  
      <ServicesSection />
      <WhyChooseUs />
      <AboutSection />
      <Footer />
    </div>
  )
}

export default App