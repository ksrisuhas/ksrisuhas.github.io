import { useEffect } from 'react'

export function Startup({running,finish}: {running:boolean, finish:()=>void}) {
  useEffect(() => {
    if (!running) return
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish()
    }
    document.addEventListener('keydown',dismiss)
    const timer = window.setTimeout(finish,1900)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('keydown',dismiss)
    }
  },[running,finish])
  if (!running) return null
  return <div className="boot" role="region" aria-label="Starting the portfolio">
    <button onClick={finish}>Skip intro <kbd>Esc</kbd></button>
    <div className="boot-stack" aria-hidden="true">
      <div className="boot-mark"><i>K</i><i>S</i><i>S</i><i>.</i></div>
      <div className="boot-label"><span>Kotha Sri Suhas</span><span>Power on</span></div>
      <div className="boot-track"><div/></div>
    </div>
  </div>
}
