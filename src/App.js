import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PortfolioChat from './components/PortfolioChat'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Value from './sections/Value'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Value />
        <Contact />
      </main>
      <Footer />
      <PortfolioChat />
    </>
  )
}
