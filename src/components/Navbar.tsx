import { useEffect, useState } from 'react'
import { profile, sections } from '../data/resume'
import { CloseIcon, DownloadIcon, MenuIcon } from './icons'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const track = () => {
      setScrolled(window.scrollY > 28)
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3
      const current = sections.findLast(name =>
        (document.getElementById(name.toLowerCase())?.getBoundingClientRect().top ?? Infinity) <= 130)
      setActive(atEnd ? 'Contact' : current ?? 'Home')
    }
    track()
    window.addEventListener('scroll', track, {passive: true})
    window.addEventListener('resize', track)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
    }
  }, [])
  return <header className={scrolled || open ? 'solid' : ''} onKeyDown={e => {
    if (e.key === 'Escape' && open) {
      setOpen(false)
      document.getElementById('toggle')?.focus()
    }
  }} onBlur={e => {if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}>
    <div className="wrap bar" onClick={e => {if ((e.target as Element).closest('a')) setOpen(false)}}>
      <a className="brand" href="#home" aria-label="Suhas, home"><img alt="" width="34" height="36" src="/favicon.svg"/>Suhas<span>.</span></a>
      <button id="toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="navigation" aria-expanded={open}
        onClick={() => setOpen(!open)}>{open ? <CloseIcon/> : <MenuIcon/>}</button>
      <nav id="navigation" className={open ? 'open' : ''} aria-label="Main">
        {sections.map(name => <a key={name} href={'#'+name.toLowerCase()}
          aria-current={active === name ? 'location' : undefined}>{name}</a>)}
      </nav>
      <a className="button resume" href={profile.resumeFile} target="_blank" rel="noreferrer"><DownloadIcon/>Resume</a>
    </div>
  </header>
}
