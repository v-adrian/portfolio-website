import MainLayout from "@/layouts/MainLayout"
import Hero from "@/sections/Hero"
import About from "@/sections/About"
import Experience from "@/sections/Experience"
import Projects from "@/sections/Projects"
import Skills from "@/sections/Skills"
import Education from "@/sections/Education"
import Certifications from "@/sections/Certifications"
import Contact from "@/sections/Contact"

function App() {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
    </MainLayout>
  )
}

export default App