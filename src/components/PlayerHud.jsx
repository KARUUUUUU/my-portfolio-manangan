import { useEffect, useRef } from 'react';
import './PlayerHud.css';

const pixelLetters = {
  K:['10001','10010','10100','11000','10100','10010','10001'],
  A:['01110','10001','10001','11111','10001','10001','10001'],
  I:['11111','00100','00100','00100','00100','00100','11111'],
  R:['11110','10001','10001','11110','10100','10010','10001'],
  U:['10001','10001','10001','10001','10001','10001','01110'],
  N:['10001','11001','11001','10101','10011','10011','10001'],
  G:['01111','10000','10000','10111','10001','10001','01111'],
  H:['10001','10001','10001','11111','10001','10001','10001'],
  T:['11111','00100','00100','00100','00100','00100','00100'],
};

function PixelName() {
  return <svg className="hud-pixel-name" viewBox="0 0 65 7" role="img" aria-label="Kairunaught" shapeRendering="crispEdges">
    {'KAIRUNAUGHT'.split('').map((letter,i)=><g key={i} transform={`translate(${i*6} 0)`}>
      {pixelLetters[letter].flatMap((row,y)=>row.split('').map((bit,x)=>bit==='1'?<path key={`${x}-${y}`} d={`M${x} ${y}h1v1h-1z`}/>:null))}
    </g>)}
  </svg>;
}

function Heart({ full, index }) {
  return <svg viewBox="0 0 11 11" className={full?'hud-heart is-full':'hud-heart'} shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#201a28" d="M1 1h3v1h3V1h3v1h1v5h-1v1H9v1H8v1H7v1H4v-1H3V9H2V8H1V7H0V2h1z"/>
    <path fill={full?'#d94753':'#504552'} d="M1 2h3v1h3V2h3v4H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1z"/>
    <path fill={full?'#fa8c89':'#746575'} d="M2 2h2v1H3v2H2z"/>
    {full&&<path fill="#a42b44" d="M9 4h1v2H9v1H8v1H7v1H6v1H5V8h2V7h1V6h1z"/>}
    {full&&<>
      <defs><clipPath id={`hud-heart-clip-${index}`}><path d="M1 2h3v1h3V2h3v4H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1z"/></clipPath></defs>
      <g clipPath={`url(#hud-heart-clip-${index})`}><path className="hud-heart-shine" style={{animationDelay:`${index*.18}s`}} fill="#fff2cd" d="M1 3h1V2h1v1h1v1H3v1H2V4H1z"/></g>
    </>}
  </svg>;
}

export default function PlayerHud() {
  const avatar = useRef(null);
  useEffect(() => {
    const logo = new Image();
    let active = true;
    logo.onload = () => {
      if (!active || !avatar.current) return;
      const context = avatar.current.getContext('2d');
      context?.clearRect(0,0,40,40);
      context?.drawImage(logo,0,0,40,40);
    };
    logo.src='/Kairunaught.png';
    return () => { active = false; };
  },[]);
  return <aside className="player-hud" aria-label="Karl's player status">
    <div className="hud-avatar"><canvas ref={avatar} width="40" height="40" role="img" aria-label="Pixelated Kairunaught astronaut helmet"/></div>
    <div className="hud-vitals"><PixelName/>
      <div className="hud-heart-row" role="img" aria-label="Health: 50 percent, 5 of 10 hearts">{Array.from({length:10},(_,i)=><Heart key={i} full={i<5} index={i}/>)}</div>
      <div className="hud-stamina-row" role="img" aria-label="Stamina: 75 percent, 6 of 8 circles">{Array.from({length:8},(_,i)=><span key={i} style={{'--shine-delay':`${1.4+i*.16}s`}} className={`hud-stamina${i<6?' is-filled':''}`}/>)}</div>
    </div>
  </aside>;
}
