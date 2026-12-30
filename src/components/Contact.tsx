import { useState } from 'react'
import { profile } from '../data/resume'
import { MailIcon, GithubIcon, LinkedinIcon } from './icons'

export function Contact() {
  const [label, setLabel] = useState('Copy email')
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setLabel('Copied!')
    } catch {
      setLabel('Select the email to copy it')
    }
  }
  return <section id="contact">
    <div className="wrap">
      <h2>Get in touch<span>.</span></h2>
      <p>I’m looking for software engineering internships and 2027 graduate roles.</p>
      <div className="actions">
        <a className="button primary" href={'mailto:'+profile.email}><MailIcon/>{profile.email}</a>
        <button className="button" onClick={copy} aria-live="polite" onBlur={() => setLabel('Copy email')}>{label}</button>
      </div>
      <footer className="row">
        <a href="#home">© {new Date().getFullYear()} {profile.name}</a>
        <div><a href={profile.github}><GithubIcon/>GitHub</a><a href={profile.linkedin}><LinkedinIcon/>LinkedIn</a></div>
      </footer>
    </div>
  </section>
}
