import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { profile } from './data/resume'

export default function App() {
  return <>
    <a className="skip" href="#projects">Skip to projects</a>
    <Navbar/>
    <main>
      <Hero/>
      <section id="profile">
        <div className="tag"><b>KSS-100</b> Profile</div>
        <div className="bio">
          <div>
            <h2>Behind the console</h2>
            <p>I’m Suhas, a final-year computer science student at <strong>GITAM University</strong> in Visakhapatnam.</p>
            <p>At CXR, I worked on a question that comes up in every engineering team. How do you find a fix someone already wrote down when you describe the bug in completely different words?</p>
            <p>I connected a Unity Editor tool to a local language model and a searchable library of fixes. Today I also lead <strong>AI/ML at GITAM’s ACM chapter</strong>.</p>
          </div>
          <aside className="plate panel">
            <div>Engineer record <span>KSS / 2027</span></div>
            <dl>
              <div><dt>Focus</dt><dd>Backend & applied AI</dd></div>
              <div><dt>Degree</dt><dd>B.Tech CSE · 2023–27</dd></div>
              <div><dt>Academics</dt><dd>9.69/10 · Top 10 in CSE</dd></div>
              <div><dt>LeetCode</dt><dd><a href={profile.leetcode}>{profile.solved} solved</a><small>223 easy · 212 medium · 77 hard</small></dd></div>
              <div><dt>Available</dt><dd>Internships & graduate roles</dd></div>
            </dl>
          </aside>
        </div>
      </section>
      <Experience/>
      <Projects/>
      <Skills/>
      <Contact/>
    </main>
    <footer><a href="#home">Kotha Sri Suhas · Back to top</a><span>Visakhapatnam · IST</span></footer>
  </>
}
