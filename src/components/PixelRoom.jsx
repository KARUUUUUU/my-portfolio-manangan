import { useEffect, useRef, useState } from 'react';
import './PixelRoom.css';
import PersonalRoom from './PersonalRoom';
import PlayerHud from './PlayerHud';
import ProjectBrowser from './ProjectBrowser';
import { certificateFrames } from './CertificateFrames';
import './MobilePortfolio.css';
import ProfessionalPortfolio from './ProfessionalPortfolio';

export default function PixelRoom() {
  const [section, setSection] = useState('About');
  const [paused, setPaused] = useState(false);
  const [professional, setProfessional] = useState(() => {
    try { return localStorage.getItem('portfolio-mode') === 'professional'; } catch { return false; }
  });
  function changeMode(value) {
    setProfessional(value);
    try { localStorage.setItem('portfolio-mode', value ? 'professional' : 'animated'); } catch { /* Mode still works when storage is unavailable. */ }
    window.scrollTo(0, 0);
  }
  const dialog = useRef(null);
  const roomViewport = useRef(null);
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 760px)');
    function centerRoom() {
      const viewport = roomViewport.current;
      if (mobile.matches && viewport) viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    }
    const frame = requestAnimationFrame(centerRoom);
    mobile.addEventListener('change', centerRoom);
    return () => { cancelAnimationFrame(frame); mobile.removeEventListener('change', centerRoom); };
  }, [professional]);
  function open(name) { setSection(name); dialog.current.showModal(); }
  if (professional) return <ProfessionalPortfolio onAnimated={()=>changeMode(false)}/>;
  return <main className={`pixel-portfolio${paused ? ' motion-paused' : ''}`}>
    <h1 className="room-sr-only">Karl Manangan's interactive pixel portfolio</h1>
    <PlayerHud/>
    <div className="room-controls" role="group" aria-label="Portfolio controls">
    <button className="professional-mode-toggle" onClick={()=>changeMode(true)}>Professional mode ↗</button>
    <button className="motion-toggle room-motion-control" onClick={()=>setPaused(!paused)} aria-pressed={paused}>{paused ? 'Play animation' : 'Pause animation'}</button>
    </div>
    <section ref={roomViewport} className="room-scene" aria-label="Karl’s interactive pixel-art workspace">
      <div className="room-canvas"><PersonalRoom/>
        {certificateFrames.map(({x,y,width,height},i)=><button key={x} className="room-hotspot hotspot-certificate" style={{'--object-x':x,'--object-y':y,'--object-width':width,'--object-height':height}} onClick={()=>open('Certificates')} aria-label={`Preview certificates, frame ${i+1}`}><span>View my certificates</span></button>)}
        <button className="room-hotspot hotspot-tumbler" aria-label="drink yo water"><span>drink yo water</span></button>
        <a className="room-hotspot hotspot-archive" href="/archive" aria-label="Open the full archive"><span>Explore the full archive</span></a>
        <button className="room-hotspot hotspot-churro" aria-label="Meet Churro, my sleeping kitten"><span>Meet Churro</span></button>

        <a className="room-hotspot hotspot-resume" href="/General%20ATS%20Resume.pdf" target="_blank" rel="noreferrer"><span>Read my resume</span></a>
        <button className="room-hotspot hotspot-wall-skills" onClick={()=>open('Skills')}><span>My skills & tools</span></button>
        <button className="room-hotspot hotspot-skills" onClick={()=>open('Skills')}><span>Skills</span></button>
        <button className="room-hotspot hotspot-work" onClick={()=>open('Projects')}><span>Explore projects</span></button>
        <button className="room-hotspot hotspot-about" onClick={()=>open('About')}><span>Meet Karl</span></button>
        <button className="room-hotspot hotspot-contact" onClick={()=>open('Contact')}><span>My contacts</span></button>
        <div className="room-hotspot hotspot-journal" tabIndex={0} role="img" aria-label="My little collection"><span>My little collection</span></div>
      </div>
    </section>
    <p className="mobile-explore-hint">Swipe sideways to explore · Tap objects</p><dialog ref={dialog} className="pixel-dialog" onClick={e=>{if(e.target===dialog.current)dialog.current.close();}}><div className="dialog-top"><span>{section.toUpperCase()} / KAIRUNAUGHT</span><button autoFocus onClick={()=>dialog.current.close()} aria-label="Close panel">×</button></div><div className="dialog-content">
      {section==='About' && <><p className="room-eyebrow">About me</p><h2>Hi, I’m Karl Andrei.</h2><p>A Computer Science student at CIIT College of Innovation and Integrated Technology, based in Caloocan City, Philippines.</p><p>I work across front-end development, UI/UX design, and automated testing. From shaping an idea in Figma to building it in React and checking it with Selenium, I enjoy connecting the details that make a product work.</p><p>I’ve also worked as a Product Owner, bringing product thinking to the things our team builds.</p><a className="pixel-link" href="/General%20ATS%20Resume.pdf" target="_blank" rel="noreferrer">Read my resume</a></>}
      {section==='Certificates' && <><p className="room-eyebrow">LEARNING &amp; MILESTONES</p><h2>My certificates</h2><iframe className="certificate-preview" src="/Manangan_Certifications.pdf#view=FitH" title="Karl Manangan certificate previews"/><a className="pixel-link" href="/Manangan_Certifications.pdf" target="_blank" rel="noreferrer">Open certificate PDF</a></>}
      {section==='Projects' && <><h2>Projects</h2><ProjectBrowser/></>}
      {section==='Skills' && <><p className="room-eyebrow">MY EVERYDAY INVENTORY</p><h2>Skills &amp; tools</h2><p>My workflow is AI-assisted. I use Claude Code to support development alongside the skills and tools below.</p>{[['Development',['React','JavaScript','HTML5','CSS']],['Design',['Figma','UI/UX design','Wireframing']],['Testing & collaboration',['Selenium','Automated testing','Git','GitHub']],['AI-assisted development',['Claude Code']],['Soft skills & productivity tools',['Project management','Google Workspace','Asana','ClickUp']]].map(([title,skills])=><div className="skill-group" key={title}><h3>{title}</h3><div>{skills.map(s=><span key={s}>{s}</span>)}</div></div>)}</>}
      {section==='Contact' && <><p className="room-eyebrow">THANK YOU FOR VISITING</p><h2>It&apos;s nice to meet you.</h2><p>Thank you for taking the time to explore my work. I&apos;m interested in opportunities in front-end development, UI/UX design, and testing, and I&apos;d be happy to share more about my experience.</p><p>You&apos;re welcome to reach me through the links below. I look forward to connecting with you.</p><a className="pixel-link" href="mailto:k.a.manangann@gmail.com">k.a.manangann@gmail.com</a><a className="pixel-link" href="mailto:karl.manangan@ciit.edu.ph">karl.manangan@ciit.edu.ph</a><div className="contact-pixels"><a href="https://github.com/KARUUUUUU" target="_blank" rel="noreferrer">GitHub</a><a href="https://instagram.com/kairunaught._" target="_blank" rel="noreferrer">Instagram</a></div></>}
    </div><div className="dialog-bottom">Thanks for stopping by. ad astra abyssosque!</div></dialog>
  </main>;
}

