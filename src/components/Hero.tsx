import { useEffect, useState } from 'react'
import { profile } from '../data/resume'
import { GithubIcon, LinkedinIcon, MailIcon } from './icons'

function Monitor() {
  return <a className="monitor" href="#terminal" aria-label="Open the contact terminal">
    <svg viewBox="0 0 194 150" fill="none" stroke="#25241e" strokeWidth="2.7" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="94" cy="137" rx="84" ry="7" fill="#272519" opacity=".14" stroke="none"/>
      <path d="M140 92c58 0 22 39 0 40H95" strokeWidth="4"/>
      <path d="M74 94v19h52V92" fill="#888579"/>
      <path d="M38 105h101l10 10-4 13H33l-5-13Z" fill="#a09d90"/>
      <path d="M38 105h101l10 10H28Z" fill="#eae5d6"/>
      <path d="M34 122h54m45 0h6" strokeWidth="4"/>
      <g className="head">
        <path d="M125 31l12-19"/><circle cx="138" cy="10" r="5" fill="#ff571e"/>
        <rect x="43" y="20" width="110" height="80" rx="10" fill="#aeaaa0"/>
        <path d="M53 20h91m-2 47h4m-4 6h4m-4 6h4m-4 6h4"/>
        <rect x="25" y="20" width="110" height="80" rx="10" fill="#eeebdf"/>
        <rect x="33" y="28" width="94" height="59" rx="10" fill="#aaa599"/>
        <rect x="36" y="31" width="88" height="54" rx="9" fill="#1f2422"/>
        <path d="M43 47q0-10 10-10h11" stroke="#ffffff44" strokeLinecap="round"/>
        <g className="eyes" fill="#ff6726" stroke="none"><rect x="57" y="45" width="8" height="17" rx="2"/><rect x="89" y="45" width="8" height="17" rx="2"/></g>
        <path d="M68 66v4h18v-4" stroke="#ff6726" strokeWidth="4"/>
        <path d="M36 93h15" stroke="#fc581e" strokeWidth="5"/><path d="M107 93h15" strokeWidth="3"/>
      </g>
      <path d="M25 122h90l-10 17H13v-5Z" fill="#a9a69c"/>
      <path d="M25 121h90l-10 13H13Z" fill="#f8f5e9"/>
      <path d="M27 125h78m-81 4h75" strokeDasharray="5 3" strokeWidth="2"/>
      <path d="M41 129h29"/>
      <path d="M136 133q5-14 19-6l4 7q0 4-6 4h-15Z" fill="#ff6426"/>
    </svg>
    <span>Open terminal</span>
  </a>
}

function Instruments() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try { localStorage.setItem('theme',dark ? 'dark' : 'light') } catch { /* Storage is optional. */ }
  },[dark])
  useEffect(() => {
    if (!armed) return
    const timer = setTimeout(() => setArmed(false), 6500)
    return () => clearTimeout(timer)
  }, [armed])
  return <div className="instruments panel" role="group" aria-label="Instrument panel">
    <i className="screws" aria-hidden="true"/>
    <div className="meter"><div><i className="led"/></div>Power</div>
    <button className="meter" role="switch" aria-checked={dark} aria-label="Night mode" onClick={() => setDark(!dark)}>
      <div><span className="rocker"><i/>{dark ? 'Ngt' : 'Day'}</span></div>Lights
    </button>
    <a className="meter" href="#projects" aria-label="Scroll to projects">
      <div><svg className="gauge" viewBox="0 0 76 46" fill="none" aria-hidden="true">
        <path d="M6 39a32 32 0 0 1 64 0" stroke="#9b9789" strokeWidth="4"/>
        <path d="M6 39a32 32 0 0 1 17-28" stroke="#319369" strokeWidth="4"/>
        <path d="M53 11a32 32 0 0 1 17 28" stroke="#f05b22" strokeWidth="4"/>
        <path d="M11 39a27 27 0 0 1 54 0" stroke="currentColor" strokeWidth="4" strokeDasharray="1.2 6.4"/>
        <path className="needle" d="M35 39 38 9 41 39Z" fill="currentColor"/><circle cx="38" cy="39" r="4" fill="currentColor"/>
      </svg></div>Scroll
    </a>
    <a className="meter" href={profile.leetcode} target="_blank" rel="noreferrer" aria-label={profile.solved+' LeetCode problems solved'}>
      <div><span className="digits">{profile.solved.split('').map((n,i) => <b key={i}>{n}</b>)}</span></div>LeetCode
    </a>
    <a className="meter" href="#profile" aria-label="View academic profile">
      <div><span className="lcd">9.69<small>/10</small></span></div>CGPA
    </a>
    <button className="meter hire" aria-label={armed ? 'Contact Suhas' : 'Lift contact cover'} aria-pressed={armed}
      onClick={() => { if (armed) window.location.hash = 'contact'; setArmed(!armed) }}>
      <div><span className="housing"><i/><b>Lift</b></span></div>{armed ? 'Contact' : 'Hire me'}
    </button>
  </div>
}

export function Hero() {
  return <section id="home" aria-label="Introduction">
    <div className="meta"><span>{profile.location}</span><span>GITAM University · CSE ’27</span><strong>Open to work</strong></div>
    <h1 aria-label={profile.name}>Kotha Sri <span>Suhas</span></h1>
    <div className="intro">
      <div>
        <p>I’m a software engineer building <em>backend systems</em> and <em>AI applications</em>. My projects help Unity developers find past fixes and cricket teams analyze match data.</p>
        <div className="links">
          <a href={profile.github} target="_blank" rel="noreferrer"><GithubIcon/>GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon/>LinkedIn</a>
          <a href={'mailto:'+profile.email}><MailIcon/>Email</a>
        </div>
      </div>
      <Monitor/>
    </div>
    <Instruments/>
  </section>
}
