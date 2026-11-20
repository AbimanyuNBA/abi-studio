import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Gallery from './components/Gallery.jsx'
import Experience from './components/Experience.jsx'
// import Projects from './components/Projects.jsx'
import Footer from './components/Footer.jsx'
import Player from './components/Player.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Experience />
        {/* <Projects /> */}
      </main>
      <Footer />
      <Player />
    </>
  )
}
