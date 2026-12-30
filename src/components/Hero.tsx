import { profile } from '../data/resume'
import { GithubIcon, LinkedinIcon, MailIcon } from './icons'

export function Hero() {
  return <section id="home" aria-label="Introduction">
    <picture>
      <source media="(max-width: 1100px)" srcSet="/night-small.webp"/>
      <img src="/night.webp" alt="" fetchPriority="high"/>
    </picture>
    <div className="wrap intro">
      <p className="available"><i/>Open to opportunities</p>
      <h1>{profile.name}<span>.</span></h1>
      <p className="role">{profile.role}</p>
      <p className="pitch">I build backend systems and AI applications. I’m a computer science student at GITAM, graduating in 2027 with a current CGPA of 9.69/10.</p>
      <div className="actions">
        <a href="#projects" className="button primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M3 6a1 1 0 0 1 1-1h6l2 2h8a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 10h18"/></svg>
          View projects
        </a>
        <a className="button" href="#contact"><MailIcon/>Get in touch</a>
      </div>
      <div className="social">
        <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><GithubIcon/></a>
        <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><LinkedinIcon/></a>
        <a href={'mailto:'+profile.email} aria-label="Email Suhas"><MailIcon/></a>
        <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>{profile.location}</span>
      </div>
    </div>
  </section>
}
