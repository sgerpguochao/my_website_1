import AboutSection from './components/About/AboutSection'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import ProjectSection from './components/Projects/ProjectSection'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProjectSection />
        <AboutSection />
      </main>
    </>
  )
}

export default App
