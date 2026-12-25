import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './Archive.css';
import { projectScreenshots } from './projectScreenshots';

const projects = [
  {"title":"Currency Exchange Wallet","description":"An Android currency exchange wallet portfolio demo. Install the APK, create an account, and confirm your email to try it. Balances and transactions do not move real money.","category":"Development","type":"ANDROID APP / APK","tags":["Android","Mobile app","Portfolio demo"],"href":"https://github.com/KARUUUUUU/currency-exchange-wallet/releases/download/v1.0.0/currency-exchange-app.apk","art":"wireframe","label":"Android APK - installation required","cta":"Download Android APK","setupUrl":"https://github.com/KARUUUUUU/currency-exchange-wallet/blob/main/README.md"},
  {"title":"Currency Exchange Wallet design","description":"Figma interface design for the Currency Exchange Wallet mobile app, including account, exchange-rate, and transaction screens.","category":"Design","type":"MOBILE UI DESIGN","tags":["Figma","UI/UX","Mobile design"],"href":"https://www.figma.com/design/uHlO3bBj2T2QgH3r8JcsJd/Untitled?node-id=0-1&p=f&t=hwJqoEwabaMEDOmg-0","art":"wireframe","label":"Explore the interface design","cta":"View Figma design"},
  { title: 'Extra Hours', category: 'Development', type: 'CAFÉ RETAIL WEBSITE', description: 'A team-built café retail website developed with React, initially using MongoDB and later migrated to Firebase.', tags: ['React', 'MongoDB', 'Firebase', 'E-commerce'], href: 'https://extra-hours.vercel.app/', art: 'shop', label: 'Explore Extra Hours' },
  { title: 'Hydro-Scout', category: 'Development', type: 'WEB APPLICATION', description: 'A team-built GIS for hydrant monitoring and water resource mapping to support firefighter response.', tags: ['React', 'Firebase', 'QA', 'Hivemind'], href: 'https://hivemind-hydro-scout.vercel.app/', art: 'map', label: 'Development + testing' },
  { title: 'Hydro-Scout prototype', category: 'Design', type: 'INTERACTIVE PROTOTYPE', description: 'The wireframes and user journeys behind the Hydro-Scout experience.', tags: ['Figma', 'Wireframing', 'UI/UX'], href: 'https://www.figma.com/proto/rbhEArgc9AMs52ZR3JM22l/Hydro-Scout-Prototype?node-id=10-2', art: 'wireframe', label: 'From idea to interface' },
  { title: 'Petshoppe', category: 'Development', type: 'E-COMMERCE', description: 'A full-stack pet shop storefront built with the Hivemind team.', tags: ['Full-stack', 'E-commerce', 'Hivemind'], href: 'https://petshoppee.vercel.app/', art: 'shop', label: 'A little shop, online' },
  { title: 'TARA! prototype', category: 'Design', type: 'BRANDING + APP DESIGN', description: 'Brand identity and interface design for a startup travel app.', tags: ['Figma', 'Branding', 'UI/UX'], href: 'https://www.figma.com/design/GYR1ThfPGN1GfvcJXgA0Ym/Tara-Prototype-Design?node-id=0-1&p=f&t=I1y0dZfo2kyBW91N-0', art: 'travel', label: 'Made for the next adventure' },
  { title: 'TARA!', category: 'Development', type: 'WEB APPLICATION', description: 'The TARA! travel web application.', tags: ['Web development', 'Travel'], href: 'https://tara-exp.vercel.app/', art: 'travel', label: 'Explore TARA!' },
];

function ProjectArt({kind}) {
  return <svg viewBox="0 0 320 158" fill="none" shapeRendering="crispEdges" aria-hidden="true">
    {kind==='map' && <><path fill="#345e60" d="M0 0h320v158H0z"/><path stroke="#527571" strokeWidth="1" d="M0 32h320M0 64h320M0 96h320M0 128h320M40 0v158M80 0v158M120 0v158M160 0v158M200 0v158M240 0v158M280 0v158"/><path stroke="#d1b582" strokeWidth="12" d="m-10 128 144-92 196 68M45-10l72 178"/><path stroke="#6bc2bd" strokeWidth="29" d="m255-10-46 72 34 106"/>{[80,150,274].map((x,i)=><g key={x} transform={`translate(${x} ${[78,31,107][i]})`}><path fill="#f0c779" d="M-9-8H9V8H4v6h-8V8h-5z"/><path fill="#3e5c60" d="M-3-3h6v6h-6z"/></g>)}</>}
    {kind==='wireframe' && <><path fill="#6b6082" d="M0 0h320v158H0z"/>{[34,131,228].map((x,i)=><g key={x}><path fill="#312e49" d={`M${x} 22h59v116h-59z`}/><path fill="#d7dfcd" d={`M${x+4} 27h51v106h-51z`}/><path fill="#91b7b0" d={`M${x+9} 35h41v7h-41zM${x+9} 50h41v${i===1?44:26}h-41z`}/><path fill="#b3bdaa" d={`M${x+9} 102h41v3h-41zM${x+9} 111h31v3h-31z`}/><path fill="#efc98b" d={`M${x+9} 120h41v7h-41z`}/></g>)}</>}
    {kind==='shop' && <><path fill="#aa7b7f" d="M0 0h320v158H0z"/><path fill="#e7c5a0" d="M66 45h188v113H66z"/><path fill="#45465e" d="M88 84h49v74H88zM156 84h74v49h-74z"/><path fill="#99c0af" d="M161 89h64v39h-64z"/><path fill="#e6b87e" d="M59 37h202v25H59z"/>{[0,1,2,3,4].map(i=><path fill="#c7716b" key={i} d={`M${60+i*40} 37h20v25h-20z`}/>)}<path fill="#f4dbad" d="M115 13h90v20h-90z"/><path fill="#68536b" d="M139 20h42v5h-42z"/><path fill="#dca863" d="M124 117h4v5h-4z"/></>}
    {kind==='travel' && <><path fill="#8eafbb" d="M0 0h320v158H0z"/><path fill="#f2d28d" d="M234 20h33v33h-33z"/><path fill="#e8dfbb" d="M28 35h66v8H28zM46 27h29v8H46z"/><path fill="#577c87" d="m100 158 120-110 100 110z"/><path fill="#376c6b" d="m-30 158 141-119 130 119z"/><path fill="#c1bc8d" d="m142 158 18-38 20-14-4 22 9 30z"/><path fill="#f4e3b8" d="M16 115h87v25H16z"/><text x="59" y="133" fill="#74643e" fontFamily="monospace" fontSize="16" fontWeight="bold" textAnchor="middle">TARA!</text></>}
  </svg>;
}

export default function Archive() {
  const [filter,setFilter]=useState('All');
  const [search,setSearch]=useState('');
  const visible=useMemo(()=>projects.filter(p=>(filter==='All'||p.category===filter)&&[p.title,p.description,...p.tags].join(' ').toLowerCase().includes(search.toLowerCase().trim())),[filter,search]);
  return <main className="pinboard-page">
    <nav className="pinboard-nav" aria-label="Archive navigation"><Link to="/" className="board-back">Back to my room</Link><span>KAIRUNAUGHT / ARCHIVE</span><a href="mailto:k.a.manangann@gmail.com">Get in touch</a></nav>
    <section className="archive-board" aria-label="Karl's project corkboard">
      <div className="board-cord" aria-hidden="true"/>
      <header className="board-intro">
        <div className="board-title-note"><span className="board-tape" aria-hidden="true"/><p className="board-eyebrow">IDEAS, BUILDS & LITTLE EXPERIMENTS</p><h1>The things<br/>I make<span>.</span></h1><p>A closer look at my work in development, design, and testing. Pick a note and explore.</p><span className="note-signature">Pinned by Karl Manangan</span></div>
        <div className="board-collections"><p className="collection-caption">Looking for the whole collection?</p><a className="board-folder folder-code" href="https://github.com/KARUUUUUU?tab=repositories" target="_blank" rel="noreferrer"><span className="folder-symbol" aria-hidden="true">&lt;/&gt;</span><div><small>THE CODE DRAWER</small><h2>Programming</h2><p>Applications, automation & technical work</p><strong>Browse GitHub</strong></div><span className="external-note">opens a new tab</span></a><a className="board-folder folder-design" href="https://drive.google.com/drive/folders/1ZHVLu4jwa3iRRD5qn7F9GCo3wfkjPfxC?usp=sharing" target="_blank" rel="noreferrer"><span className="folder-symbol" aria-hidden="true">&#10023;</span><div><small>THE CREATIVE DRAWER</small><h2>Design & beyond</h2><p>UI/UX, branding, photography & documents</p><strong>Open creative archive</strong></div><span className="external-note">opens a new tab</span></a></div>
      </header>
      <section className="board-project-section" aria-labelledby="pinned-work-title">
        <div className="board-toolbar"><div><p className="board-eyebrow">ON THE BOARD</p><h2 id="pinned-work-title">Pinned projects</h2></div><label className="board-search"><span>Find a project</span><input type="search" placeholder="Try React or Figma..." value={search} onChange={e=>setSearch(e.target.value)}/></label></div>
        <div className="board-filters" aria-label="Filter projects">{['All','Development','Design'].map(name=><button key={name} onClick={()=>setFilter(name)} aria-pressed={filter===name}>{name}</button>)}<span role="status">{visible.length} {visible.length===1?'project':'projects'}</span></div>
        <div className="pinned-projects">{visible.map(p=><article key={p.title} className={`pinned-project pinned-${p.art}`}><span className="board-pin" aria-hidden="true"/><a className="project-art-link" href={p.href} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>{projectScreenshots[p.title]?<img src={projectScreenshots[p.title]} alt={`${p.title} screenshot`} loading="lazy"/>:<ProjectArt kind={p.art}/>}<span>{p.label}</span></a><div className="pinned-copy"><p className="project-type">{p.type}</p><h3>{p.title}</h3><p>{p.description}</p><ul aria-label="Project tools">{p.tags.map(t=><li key={t}>{t}</li>)}</ul><a className="note-open" href={p.href} target="_blank" rel="noreferrer">{p.cta || (p.category==='Design'?'View prototype':'Visit project')}</a>{p.setupUrl&&<a className="note-open" href={p.setupUrl} target="_blank" rel="noreferrer">Setup instructions &amp; source &nearr;</a>}</div></article>)}</div>
        {visible.length===0&&<div className="empty-board"><h3>No matching notes.</h3><p>Try a different name or tool.</p><button onClick={()=>{setSearch('');setFilter('All');}}>Show all projects</button></div>}
      </section>
      <footer className="board-footer"><span>More ideas are always finding their way here.</span><Link to="/">Back to my room</Link></footer>
    </section>
    <footer className="pinboard-credit">Karl Andrei Manangan &middot; Development / Design / Testing</footer>
  </main>;
}
