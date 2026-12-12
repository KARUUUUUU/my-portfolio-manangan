import { useState } from 'react';
import './ProjectBrowser.css';
import { projectScreenshots as screenshots } from './projectScreenshots';

const projects = [
  {title:'Extra Hours',description:'A team-built café retail website developed with React, initially using MongoDB and later migrated to Firebase.',tags:'React · MongoDB · Firebase · E-commerce',url:'https://extra-hours.vercel.app/',kind:'shop'},
  {title:'Hydro-Scout',description:'A team-built GIS for hydrant monitoring and water resource mapping to support firefighter response.',tags:'React · Firebase · QA · Hivemind',url:'https://hivemind-hydro-scout.vercel.app/',kind:'map'},
  {title:'Hydro-Scout prototype',description:'Wireframes and user journeys behind the Hydro-Scout experience.',tags:'Figma · Wireframing · UI/UX',url:'https://www.figma.com/proto/rbhEArgc9AMs52ZR3JM22l/Hydro-Scout-Prototype?node-id=10-2',kind:'prototype'},
  {title:'Petshoppe',description:'A full-stack pet shop storefront built with the Hivemind team.',tags:'Full-stack · E-commerce',url:'https://petshoppee.vercel.app/',kind:'shop'},
  {title:'TARA!',description:'The TARA! travel web application.',tags:'Web development · Travel',url:'https://tara-exp.vercel.app/',kind:'travel'},
  {title:'TARA! prototype',description:'Brand identity and interface design for a startup travel app.',tags:'Figma · Branding · UI/UX',url:'https://www.figma.com/design/GYR1ThfPGN1GfvcJXgA0Ym/Tara-Prototype-Design?node-id=0-1&p=f&t=I1y0dZfo2kyBW91N-0',kind:'prototype'},
];

function Thumbnail({kind}) {
  return <svg viewBox="0 0 128 80" fill="none" shapeRendering="crispEdges" aria-hidden="true">
    <path fill={kind==='map'?'#2c5d60':kind==='shop'?'#986979':kind==='travel'?'#718da7':'#6a5c83'} d="M0 0h128v80H0z"/>
    {kind==='map'?<><path stroke="#a9b28c" strokeWidth="6" d="m-5 65 62-51 80 32M22 0l29 80"/><path stroke="#65b4b2" strokeWidth="12" d="m99 0-17 35 10 45"/><path fill="#f0c77c" d="M27 35h8v10h-8zM65 19h8v10h-8zM104 53h8v10h-8z"/></>:kind==='shop'?<><path fill="#dfc39c" d="M26 23h76v57H26z"/><path fill="#eac181" d="M22 20h84v13H22z"/><path fill="#c76f6a" d="M28 20h9v13h-9zM49 20h9v13h-9zM70 20h9v13h-9zM91 20h9v13h-9z"/><path fill="#42606c" d="M36 44h20v36H36z"/><path fill="#9ac4af" d="M65 44h27v22H65z"/></>:kind==='travel'?<><path fill="#f2d28b" d="M93 10h17v17H93z"/><path fill="#4d7783" d="m33 80 57-60 47 60z"/><path fill="#376d68" d="m-8 80 54-56 61 56z"/><path fill="#d6c38b" d="m61 80 5-22h7l4 22z"/></>:<>{[20,54,88].map(x=><g key={x}><path fill="#292f46" d={`M${x} 12h25v57h-25z`}/><path fill="#c7d8c5" d={`M${x+3} 16h19v49h-19z`}/><path fill="#80aaa7" d={`M${x+5} 21h15v15h-15zM${x+5} 42h15v3h-15zM${x+5} 49h11v3h-11z`}/></g>)}</>}
  </svg>;
}

export default function ProjectBrowser() {
  const [selected,setSelected]=useState(0);
  const project=projects[selected];
  const screenshot = screenshots[project.title];
  return <div className="project-browser">
    <div className="project-picker" aria-label="Projects">
      {projects.map((p,i)=><article key={p.title} className={`project-option${selected===i?' selected':''}`}>
        <button className="project-select" onClick={()=>setSelected(i)} aria-pressed={selected===i} aria-controls="system-preview"><span className="project-thumb">{screenshots[p.title]?<img src={screenshots[p.title]} alt="" loading="lazy"/>:<Thumbnail kind={p.kind}/>}</span><span><strong>{p.title}</strong><small>{p.tags}</small></span></button>
        <p>{p.description}</p>
      </article>)}
    </div>
    <section className="system-preview" id="system-preview" aria-label={`${project.title} preview`}>
      <div className="preview-titlebar"><span aria-hidden="true">● ● ●</span><span>{project.title}</span></div>
      <div className="static-project-preview">{screenshot?<img key={screenshot} src={screenshot} alt={`${project.title} screenshot`}/>:<Thumbnail kind="prototype"/>}</div>
      <div className="preview-details"><span className="preview-kind">{project.kind==='prototype'?'PROTOTYPE PREVIEW':'PROJECT PREVIEW'}</span><h3>{project.title}</h3><p>{project.description}</p><a className="pixel-link" href={project.url} target="_blank" rel="noreferrer">Open {project.kind==='prototype'?'prototype':'project'}</a></div>
    </section>
  </div>;
}
