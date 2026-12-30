import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export default function App() {
  return <>
    <a className="skip" href="#projects">Skip to projects</a>
    <Navbar/>
    <main>
      <Hero/>
      <Projects/>
      <Experience/>
      <Skills/>
      <Contact/>
    </main>
  </>
}
