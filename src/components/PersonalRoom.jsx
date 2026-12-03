import IdentityWall from './IdentityWall';
import Corkboard from './Corkboard';
import PixelPortrait from './PixelPortrait';
import RoomKitten from './RoomKitten';
import CertificateFrames from './CertificateFrames';

import SeatedCharacter from './SeatedCharacter';
import { useEffect, useRef, useState } from 'react';

function RgbFan({ x, y, size = 1 }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}><path fill="#131923" d="M-29-36h58v7h7v58h-7v7h-58v-7h-7v-58h7z"/><g className="rgb-cycle"><path stroke="url(#rgb-ring)" strokeWidth="7" d="M-15-25h30v5h10v10h5v20h-5v10H15v5h-30v-5h-10V10h-5v-20h5v-10h10z"/><g className="case-blades"><path fill="#73b9f2" d="M0-4-15-22h16l9 13z"/><path fill="#d579d2" d="m4 0 18-15v16l-13 9z"/><path fill="#efaa72" d="m0 4 15 18H-1L-10 9z"/><path fill="#b58be7" d="m-4 0-18 15V-1l13-9z"/></g></g><path fill="#d1d4e5" d="M-5-6H5v12H-5z"/><path fill="#262735" d="M-3-4h6v8h-6z"/></g>;
}

function Figures() {
  return <g>
    {/* One low, open acrylic bridge, as in the close-up. */}
    <path fill="#c4dedb" fillOpacity=".22" stroke="#d3e1d9" strokeOpacity=".85" strokeWidth="1.5" d="M176 375h486v5H176zM181 380h7v33h-7zM650 380h7v33h-7z"/>
    <path stroke="#edf2e5" strokeOpacity=".85" strokeWidth="1" d="M177 376h484M183 382v29m469-29v29"/>
    <path fill="#8fa8aa" d="M179 411h11v2h-11zM648 411h11v2h-11z"/>
    <g fill="#293444" fillOpacity=".22"><path d="M184 373h78v3h-78zM276 373h43v3h-43zM350 373h38v3h-38zM408 373h55v3h-55zM489 373h29v3h-29zM539 373h42v3h-42z"/></g>
    {/* Skullpanda box: open black flaps and a tall illustrated front. */}
    <path fill="#163554" d="M184 293h63v82h-63z"/><path fill="#102840" d="m247 293 14 7v74l-14 1zM184 293l9-17h44l10 17z"/><path fill="#284f76" d="M194 278h41v16h-41z"/><path fill="#487da4" d="M188 300h55v65h-55z"/><path fill="#1b4265" d="M195 315h39v38h-39z"/><path fill="#6c9dc6" d="M202 321h25v23h-25z"/><path fill="#badcf2" d="M207 326h16v15h-16z"/><path fill="#254a75" d="M206 318h19v8h-19zM209 332h3v3h-3zM219 332h3v3h-3z"/><path fill="#4887b9" d="M202 345h25v13h-25z"/><path fill="#8ec7e8" d="M188 302h8v6h-8zM234 350h9v11h-9z"/><text x="215" y="312" textAnchor="middle" fontSize="5.5" fontFamily="monospace" fill="#e0f1ff">SKULLPANDA</text><text x="215" y="370" textAnchor="middle" fontSize="5" fontFamily="monospace" fill="#abd8f5">CHAPTER VIII</text>
    {/* Hirono wears an oversized tan leaf-like coat. */}
    <g transform="translate(274 311)"><path fill="#81705a" d="M0 8h5V1h8v-4h17v5h9v8h5v15H0z"/><path fill="#b0a087" d="M6 3h7v6H6zM18 0h7v5h-7zM29 5h9v7h-9z"/><path fill="#ceb497" d="M7 15h30v22H7z"/><path fill="#8c7860" d="M8 17h5v8H8zM26 18h5v8h-5z"/><path fill="#4d4841" d="M10 25h3v3h-3zM28 25h3v3h-3z"/><path fill="#b9a078" d="m1 35 18 10 20-12 7 11-9 11v8H4V53l-9-12z"/><path stroke="#827357" strokeWidth="2" d="m3 39 16 16 5-15m-4 15 14-11"/><path fill="#a58e6c" d="M7 59h12v5H7zM25 59h10v5H25z"/></g>
    {/* Gear 5 figure floats on a slender blue display support. */}
    <g transform="translate(349 316)"><path fill="#244452" d="M14 41h4v14h-4zM2 54h32v5H2z"/><path fill="#eee8d4" d="M8 4h5v-7h9v-5h7v5h6v8h5v10H9z"/><path fill="#d9b08a" d="M16 9h17v13H16z"/><path fill="#554241" d="M19 16h9v3h-9z"/><path fill="#f6e9ce" d="M12 23h17v15H12zM1 17h11v7H1zM29 19h13v7H29z"/><path fill="#d6ab80" d="M-3 17h6v6h-6zM41 17h6v6h-6z"/><path fill="#c5a079" d="m12 37-10 8 4 5 14-9 13 7 4-6-13-8z"/><path fill="#8b689f" d="M11 31h20v6H11z"/><path stroke="#efead9" strokeWidth="3" d="M4 10H0V3h8m30 9h9v-7h-5"/></g>
    {/* Seated cat: a large round head and pointed red-lined ears, not a waving paw. */}
    <g transform="translate(407 293)"><path fill="#e3dfce" d="M0 17V0h7l10 11h19L47 0h7v18h5v28h-5v10H0V46h-5V21h5z"/><path fill="#ac6959" d="M5 5h3l8 13H5zM48 6h2v12H39z"/><path fill="#faf0dc" d="M4 24h47v23H4z"/><path fill="#31363b" d="M5 28h15v10H5zM34 28h15v10H34z"/><path fill="#e3dfce" d="M8 27h10v3H8zM36 27h10v3H36z"/><path fill="#e6dfc7" d="M10 29h3v8h-3zM39 29h3v8h-3z"/><path fill="#30343a" d="M24 39h7v4h-7z"/><path stroke="#55534a" strokeWidth="1" d="M27 43v4l-6 3m6-3 6 3M0 39h10M0 43h9m37-4h11m-10 4h10"/><path fill="#eee5cd" d="M8 56h39v17H8zM2 59h9v15H2zM44 59h9v15h-9z"/><path fill="#91594c" d="M9 55h37v4H9z"/><path fill="#d8b460" d="M21 60h14v16H21z"/><path stroke="#64513f" strokeWidth="1" d="M24 64h8m-4-2v11m-4-4h8"/><path fill="#f3e7cf" d="m18 73 13 4-4 5-14-6z"/></g>
    {/* The additional round portrait and black-hatted figure visible in the photo. */}
    <g transform="translate(485 318)"><path fill="#bea47e" d="M0 9h6V2h21v7h6v29h-6v6H6v-6H0z"/><path fill="#c19d76" d="M8 17h20v19H8z"/><path fill="#8f644a" d="M14 16h15v15h-8v-6h-7z"/><path stroke="#b5b7ab" strokeWidth="2" d="M16 44v10m-9 3h20m-20-8 9 5 10-6"/></g>
    <g transform="translate(536 310)"><path fill="#222b30" d="m1 10 43-5 2 7-44 6zM9-2h25v12H9z"/><path fill="#a68b65" d="M9 5h25v5H9z"/><path fill="#d7b490" d="M10 17h24v17H10z"/><path fill="#3e3432" d="M14 23h4v4h-4zM27 23h4v4h-4z"/><path fill="#273332" d="M10 35h26v23H10zM5 37h5v19H5zM36 37h5v19h-5z"/><path fill="#b5ad7b" d="M14 38h4v5h-4z"/><path fill="#383e3c" d="M4 58h40v7H4z"/></g>
    {/* Small pieces beneath the transparent bridge. */}
    <path fill="#8a8d86" d="M292 382h25v25h-25z"/><path fill="#303d3f" d="M295 389h8v3h-8zM308 389h7v3h-7z"/><path fill="#526e71" d="M515 383h22v24h-22z"/><path fill="#a7c6c7" d="M518 384h16v11h-16z"/><path stroke="#9db8b4" strokeWidth="2" d="M520 382v-8m6 8v-10m6 10v-8"/>
  </g>;
}

export default function PersonalRoom() {
  const sceneRef = useRef(null);
  const [camera, setCamera] = useState('-192.5 20 1580 710');
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const ratio = width / height;
      const cameraWidth = Math.max(1580, 710 * ratio);
      const cameraHeight = cameraWidth / ratio;
      const cameraX = (1195 - cameraWidth) / 2;
      const cameraY = Math.min(20, 725 - cameraHeight);
      setCamera(`${cameraX} ${cameraY} ${cameraWidth} ${cameraHeight}`);
      const canvas = sceneRef.current.parentElement;
      canvas.style.setProperty('--camera-x', cameraX);
      canvas.style.setProperty('--camera-y', cameraY);
      canvas.style.setProperty('--camera-width', cameraWidth);
      canvas.style.setProperty('--camera-height', cameraHeight);
    });
    observer.observe(sceneRef.current.parentElement);
    return () => observer.disconnect();
  }, []);
  return <svg ref={sceneRef} className="room-art personal-room-art" viewBox={camera} xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges" fill="none" aria-hidden="true">
    <defs>
      <filter id="pixel-object-shadow" x="-20%" y="-20%" width="150%" height="150%" colorInterpolationFilters="sRGB"><feOffset in="SourceAlpha" dx="4" dy="4"/><feFlood floodColor="#242331" floodOpacity=".28"/><feComposite in2="SourceAlpha" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="pixel-wall-shadow" x="-15%" y="-15%" width="140%" height="140%" colorInterpolationFilters="sRGB"><feOffset in="SourceAlpha" dx="7" dy="8"/><feFlood floodColor="#292633" floodOpacity=".3"/><feComposite in2="SourceAlpha" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <pattern id="taupe-wall" width="28" height="28" patternUnits="userSpaceOnUse"><path fill="#9d8c80" d="M0 0h28v28H0z"/><path fill="#a39284" d="M3 6h2v2H3zM20 21h2v2h-2z"/></pattern>
      <pattern id="black-grain" width="150" height="24" patternUnits="userSpaceOnUse"><path fill="#22232a" d="M0 0h150v24H0z"/><path stroke="#17181e" strokeWidth="2" d="M0 5h69m14 0h67M12 13h98m11 0h29M0 20h32m16 0h91"/></pattern>
      <linearGradient id="rgb-ring"><stop stopColor="#60daff"/><stop offset=".25" stopColor="#b080ff"/><stop offset=".5" stopColor="#ff6bc7"/><stop offset=".75" stopColor="#ffc77c"/><stop offset="1" stopColor="#86f0bc"/></linearGradient>
      <pattern id="room-floor" width="140" height="60" patternUnits="userSpaceOnUse"><path fill="#eeeae0" d="M0 0h140v60H0z"/><path stroke="#d2cec4" strokeWidth="2" d="M0 59h140M139 0v60"/></pattern>
      <clipPath id="parted-room-curtains"><path d="M275-10000h430V0l-11 540H275zM753-10000h272V540H766L753 0z"/></clipPath>
      <clipPath id="night-window-gap"><path d="M692-10000h77v10320h-77z"/></clipPath>
    </defs>
    <path fill="url(#taupe-wall)" d="M-10000-10000h20000v20000h-20000z"/><path fill="url(#room-floor)" d="M-10000 555h20000v10000h-20000z"/>
    <path fill="#655a57" d="M-10000 546h20000v10h-20000z"/>
    {/* The interior fills the entire panel: no roof, exterior, or floating island. */}
    <path fill="url(#taupe-wall)" d="M0 0h1100v555H0z"/><path fill="#88776e" d="M0-10000h40v10555H0z"/><path fill="#b29e8a" d="M40-10000h5v10555h-5z"/>
    <path fill="url(#room-floor)" d="M0 555h1100v125H0z"/><path fill="#655a57" d="M0 546h1100v10H0z"/>
    {/* A narrow moonlit view through slightly parted curtains. */}
    <g clipPath="url(#night-window-gap)">
      <path fill="#202d4b" d="M692-10000h77v10540h-77z"/>
      <path fill="#344264" d="M692 276h77v264h-77z"/>
      <g fill="#dce1c2"><path d="M710 44h2v2h-2zM751 86h2v2h-2zM719 204h2v2h-2zM745 262h2v2h-2z"/></g>
      <path fill="#eee3bb" d="M726 119h13v4h4v14h-4v4h-13v-4h-4v-14h4z"/>
      <path fill="#202d4b" d="M734 117h10v20h-7v-4h-3z"/>
      <g className="window-night-cloud" fill="#7989a6" fillOpacity=".4"><path d="M670 175h43v-5h19v5h24v7h-86zM725 245h36v-6h17v6h22v6h-75z"/></g>
      <g className="window-night-bird" stroke="#a8b4c5" strokeWidth="2"><path d="m683 226 5-3 5 5 5-5 5 3"/></g>
      <path fill="#1a293f" d="M692 428h18v-31h20v19h13v-23h26v147h-77z"/>
      <path fill="#29415b" d="M699 436h4v5h-4zM718 416h4v5h-4zM750 415h4v5h-4z"/>
    </g>
    <path fill="#c5b39a" d="M694 320h72v5h-72z"/>
    <path fill="#7c6a60" d="M694 325h72v3h-72z"/>

    {/* Full-height cream curtains and uninterrupted folds, parted at the center. */}
    <g clipPath="url(#parted-room-curtains)">
    <path fill="#d3cbbb" d="M275-10000h750v10540H275z"/>
    {[0,1,2,3,4,5,6,7,8,9,10,11].map(i=><g key={i}><path fill={i%2?'#bcb5a8':'#e0d8c7'} d={`M${280+i*62} -10000h22v10535h-22z`}/><path fill="#eee3cd" fillOpacity=".45" d={`M${303+i*62} -10000h7v10535h-7z`}/><path fill="#a49e94" fillOpacity=".5" d={`M${325+i*62} -10000h7v10535h-7z`}/></g>)}
    <path stroke="#b6ac9d" strokeWidth="2" d="M277 531h747M277 537h747"/>
    </g>
    <Corkboard/>
    <CertificateFrames/>
    {/* Smaller pixel portrait on the open wall beside the corkboard. */}
    <g transform="translate(94 157) scale(.75) translate(-75 -130)" filter="url(#pixel-wall-shadow)">
      <path fill="#463844" d="M75 130h148v220H75z"/>
      <path fill="#b99a70" d="M78 133h142v214H78z"/>
      <path fill="#ead0a2" d="M78 133h142v4H82v210h-4z"/>
      <path fill="#82654f" d="M216 137h4v210H82v-4h134z"/>
      <path fill="#e5ddca" d="M86 141h126v198H86z"/>
      <path fill="#494055" d="M92 147h114v186H92z"/>
      <PixelPortrait/>
      <path fill="#f8ebd2" fillOpacity=".08" d="M93 148h8v184h-8z"/>
    </g>
    <g transform="translate(1010 -10) scale(1.15)"><IdentityWall/></g>
    {/* Stepped cast shadows run down/right from the room's upper-left light. */}
    <g fill="#4d4652" fillOpacity=".12">
      <path d="M145 555h781v9h15v38H159v-9h-14z"/>
      <path d="M132 638h32v8h28v7h-48v-4h-12zM917 638h26v8h32v7h-46v-5h-12z"/>
      <path d="M1017 596h60v5h20v8h-75v-4h-5z"/>
      <path d="M560 674h192v7h19v8H548v-8h12z"/>
    </g>
    <g fill="#433c48" fillOpacity=".13"><path d="M131 646h26v4h-26zM916 646h25v4h-25zM1022 599h48v4h-48z"/></g>
    {/* Desk frame, rear cable tray, and the monitor's articulated arm. */}
    <path fill="#191c22" d="M121 481h823v17H121zM131 498h14v149h-14zM916 498h14v149h-14zM145 603h771v12H145z"/>
    <path fill="#24272d" d="M367 513h449v23H367z"/><path stroke="#333239" strokeWidth="4" d="M545 392v26l119 23v48M579 402v29l119 33v30"/>
    <path fill="#161c23" d="M607 359h15v47h-15zM594 398h32v14h-32z"/><path stroke="#202630" strokeWidth="15" d="m611 405 53 35 14-28"/><path fill="#30343b" d="M657 433h15v15h-15zM673 406h13v75h-13z"/><path fill="#141b23" d="M664 474h35v10h-35z"/>
    <path fill="url(#black-grain)" d="M92 473h877v8H92z"/><path fill="#11161c" d="M92 481h877v13H92z"/><path fill="#38343a" d="M92 473h877v3H92z"/>
    <path fill="#1d2630" d="M607 303h15v60h-15z"/><path fill="#38424c" d="M609 308h3v48h-3z"/>
    <g transform="translate(0 60)" filter="url(#pixel-object-shadow)"><Figures/></g>
    <g filter="url(#pixel-object-shadow)">
    {/* Closed laptop seen edge-on, resting on the same tabletop baseline. */}
    <path fill="#696b6b" d="M140 464h192v5H140z"/>
    <path fill="#b0b1a8" d="M144 464h184v1H144z"/>
    <path fill="#353c44" d="M137 469h198v4H137z"/>
    <path fill="#1e2831" d="M146 470h17v1h-17zM312 470h12v1h-12z"/>
    </g>
    <g transform="translate(0 -29)" filter="url(#pixel-wall-shadow)">
    {/* Large monitor. It floats on the arm, with no pedestal stand. */}
    <path fill="#101820" d="M300 146h388v233H300z"/><path fill="#424047" d="M304 149h380v226H304z"/><path fill="#18333b" d="M310 155h368v211H310z"/>
    <path fill="#345563" d="M310 155h368v17H310z"/><g fill="#e5b077"><path d="M317 161h5v5h-5z"/><path fill="#82bca5" d="M326 161h5v5h-5z"/><path fill="#c899ba" d="M335 161h5v5h-5z"/></g>
    {/* Left quarter: a miniature YouTube player and video list. */}
    <path fill="#17242e" d="M310 172h92v185h-92z"/>
    <path fill="#263642" d="M314 177h84v14h-84z"/>
    <path fill="#e65b5c" d="M318 181h12v7h-12z"/>
    <path fill="#f6e5d8" d="m323 182 4 2-4 2zM334 182h24v3h-24z"/>
    <path fill="#506d82" d="M317 199h78v49h-78z"/>
    <path fill="#718ca2" d="M317 199h78v23h-78z"/>
    <path fill="#3d5667" d="m317 239 19-21 16 14 14-21 29 27v10h-78z"/>
    <path fill="#e9c780" d="M374 205h9v9h-9z"/>
    <path fill="#15232c" d="M317 242h78v6h-78z"/>
    <path fill="#e65b5c" d="M320 244h43v2h-43z"/>
    <path fill="#e9e3ca" d="M362 243h2v4h-2zM320 253h57v3h-57z"/>
    <path fill="#718e96" d="M320 260h38v2h-38z"/>
    {[0,1,2,3].map(i=><g key={i}><path fill={['#557d88','#82749a','#7b9075','#99715f'][i]} d={`M317 ${274+i*20}h27v15h-27z`}/><path fill="#b5c3b7" d={`M349 ${276+i*20}h42v2h-42z`}/><path fill="#718e96" d={`M349 ${282+i*20}h29v2h-29z`}/></g>)}
    <path fill="#70908d" d="M402 172h2v185h-2z"/>
    {/* Right three quarters: editor sidebar, animated code, and minimap. */}
    <path fill="#23323d" d="M404 172h274v185H404z"/>
    <path fill="#2d414b" d="M408 177h44v173h-44z"/>
    <path fill="#659688" d="M414 188h31v3h-31zM414 200h23v3h-23zM418 212h28v3h-28zM418 224h18v3h-18z"/>
    {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=><g key={i} className="code-line" style={{animationDelay:`${i*.3}s`}}><path fill="#6b858a" d={`M459 ${188+i*10}h4v3h-4z`}/><path fill={['#83ceaf','#d4a4d1','#edc77e','#89b8dd'][i%4]} d={`M${470+i%3*6} ${188+i*10}h${[83,47,111,71,99,39][i%6]}v3h-${[83,47,111,71,99,39][i%6]}z`}/><path fill="#789d9b" d={`M${594+i%2*6} ${188+i*10}h15v3h-15z`}/></g>)}
    <path fill="#1c2b35" d="M620 178h51v172h-51z"/>
    <g fill="#a2af9b">{[0,1,2,3,4,5,6,7].map(i=><path key={i} d={`M627 ${191+i*13}h${20+i%3*6}v3h-${20+i%3*6}z`}/>)}</g>
    <path className="terminal-cursor" fill="#ffe0a1" d="M483 342h5v5h-5z"/>
    <path fill="#567a7c" d="M310 357h368v9H310z"/>
    <path fill="#a7bab0" d="M480 369h32v2h-32z"/>
    {/* Hedwig on the top bezel, with a soft white body and yellow eyes. */}
    <g className="hedwig"><path fill="#c8c9c3" d="M458 112h5V91h6V80h35v8h8v24h6v24h-8v10h-44v-10h-8z"/><path fill="#f0eee0" d="M468 93h35v41h-35zM476 83h19v10h-19z"/><path fill="#a3aaa9" d="M458 112h9v24h-9zM506 111h12v21h-12z"/><path fill="#758285" d="M468 96h12v16h-12zM489 96h13v16h-13z"/><path fill="#e2cf76" d="M471 98h7v11h-7zM491 98h8v11h-8z"/><path fill="#202e39" d="M474 99h4v9h-4zM494 99h4v9h-4z"/><path fill="#7c8585" d="M481 110h7v8h-7z"/><path fill="#aeb6b0" d="M475 122h3v4h-3zM491 124h3v4h-3zM483 130h3v4h-3z"/><path fill="#333d42" d="M468 142h11v5h-11zM490 142h11v5h-11z"/></g>
    </g>
    <g transform="translate(0 33)" filter="url(#pixel-object-shadow)">
    {/* Blue mini desk fan in front of the display base. */}
    <path fill="#517d99" d="M437 391h15v34h-15z"/><path fill="#6fa1ba" d="M429 421h32v15h-32zM425 433h40v7h-40z"/>
    <g transform="translate(445 373) scale(1 1.38) translate(-445 -373)">
    <path fill="#284c64" d="M417 349h56v7h7v34h-7v7h-56v-7h-7v-34h7z"/><path stroke="#7baec5" strokeWidth="6" d="M425 348h40v6h10v11h6v16h-6v10h-10v6h-40v-6h-10v-10h-6v-16h6v-11h10z"/>
    <g className="desk-fan-blades" fill="#5386a3"><path d="M442 369v-17h10l9 9-12 12zM449 374h18v11h-14l-9-8zM442 378v13h-12v-11l10-9zM438 372h-15v-11h12l9 10z"/></g><path stroke="#91b6c6" strokeWidth="1" d="M419 358l52 28m-47-34 44 39m-35-42 25 45m-13-47v48m-26-9 52-28m-47 33 44-39m-35 42 25-45"/><path fill="#132e45" d="M439 366h12v13h-12z"/>
    </g>
    </g>
    {/* Orthographic glass tower: flat top, vertical sides, no perspective planes. */}
    <g className="pc-case" filter="url(#pixel-wall-shadow)">
      <path fill="#101720" d="M731 230h225v236H731z"/>
      <path fill="#313a45" d="M731 230h225v6H731z"/>
      <path fill="#202a37" d="M739 241h190v215H739z"/>
      <path fill="#354354" fillOpacity=".3" d="M744 246h180v205H744z"/>
      <path fill="#1a2430" d="M750 257h73v125h-73z"/>
      <path fill="#39404f" d="M784 286h28v39h-28z"/>
      <path stroke="#76667f" strokeWidth="3" d="M795 325v24h24v-18M778 309v57h43"/>
      <path fill="#4b4557" d="M750 386h73v12h-73z"/>
      <path className="rgb-cycle" fill="#8fe8cb" d="M753 390h58v3h-58z"/>
      <RgbFan x={770} y={278} size={.57}/>
      <path fill="#16202b" d="M830 242h97v211h-97z"/>
      <RgbFan x={878} y={279} size={.82}/>
      <RgbFan x={878} y={346} size={.82}/>
      <RgbFan x={878} y={413} size={.82}/>
      <path stroke="#627182" strokeOpacity=".7" strokeWidth="2" d="M739 241h190v215H739z"/>
      <path fill="#b9ced7" fillOpacity=".07" d="M744 246h5v203h-5zM919 246h4v203h-4z"/>
      <path fill="#0d1721" d="M931 236h25v230h-25zM731 456h225v10H731z"/>
      {Array.from({length:28},(_,i)=><path key={i} fill="#48505e" d={`M937 ${245+i*7}h2v2h-2zM945 ${248+i*7}h2v2h-2z`}/>)}
      <path fill="#e1c870" d="M748 247h12v12h-12z"/>
      <path fill="#c66168" d="M752 245h10v8h-10z"/>
      <path fill="#35333b" d="M750 253h6v4h-6z"/>
      <path className="terminal-cursor" fill="#64c7f1" d="M916 233h7v2h-7z"/>
      <path fill="#10171e" d="M742 466h15v7h-15zM929 466h15v7h-15z"/>
    </g>
    <g filter="url(#pixel-object-shadow)">
    {/* Edge-on mat, keyboard and mouse: no visible trapezoid top planes. */}
    <path fill="#237a70" d="M338 470h379v3H338z"/>
    <path fill="#123d45" d="M569 470h127v3H569z"/>
    <path fill="#111923" d="M349 465h206v5H349z"/>
    <path fill="#484747" d="M354 461h194v4H354z"/>
    {Array.from({length:16},(_,i)=><path key={i} fill={i>12?'#e9c444':'#252c35'} d={`M${356+i*12} 459h9v5h-9z`}/>)}
    <path fill="#ebc53e" d="M399 464h80v2h-80z"/>
    <path fill="#121c28" d="M607 466h29v4h-29zM613 462h16v4h-16z"/>
    <path fill="#7f8d94" d="M620 462h2v2h-2z"/>
    {/* Tumbler, bowl and hub share the tabletop contact line at y=473. */}
    <path fill="#dbe4d5" fillOpacity=".2" stroke="#c6d0c6" strokeWidth="2" d="m106 420 26-2-2 55h-22z"/>
    <path fill="#b86358" d="M109 428h21v13h-21z"/>
    <path stroke="#a4b8b8" strokeWidth="2" d="m117 427 5-36"/>
    <path fill="#ede7cd" d="M366 457h40v8h-4v8h-32v-8h-4z"/>
    <path fill="#bbbda9" d="M370 459h32v3h-32z"/>
    <path fill="#8f9190" d="M217 467h52v6h-52z"/>
    <path fill="#41454c" d="M229 470h11v2h-11z"/>
    </g>
    <path stroke="#19232c" strokeWidth="7" d="M954 493v19m-22 23v-14l10-11h23l12 11v14"/><path fill="#1a252e" d="M927 530h15v34h-15zM968 530h15v34h-15z"/>
    <path stroke="#232b35" strokeWidth="3" d="M545 393v21l21 10v17"/>
    <path fill="#beb4a2" d="M552 548h91v31h-91z"/><path fill="#3c4247" d="M565 556h11v13h-11zM593 556h11v13h-11z"/>
    {/* AquaFlask beneath the corkboard: blue lid, pale boot and braided carry strap. */}
    <g transform="translate(-96 514)">
      <path fill="#514b55" fillOpacity=".18" d="M1 106h54v4h12v6H-3v-6h4z"/>
      <g filter="url(#pixel-object-shadow)">
        <path fill="#619bb3" d="M8 24h32v5h5v69h-4v9H8v-5H4V34h4z"/>
        <path fill="#88bed0" d="M9 30h26v64H9z"/>
        <path fill="#abd8df" d="M9 34h5v46H9z"/>
        <path fill="#51859a" d="M36 34h5v61h-5z"/>
        <path fill="#c6c9be" d="M4 82h37v20h-4v7H9v-5H4z"/>
        <path fill="#e0e0d0" d="M8 84h7v16H8zM9 104h28v3H9z"/>
        <path fill="#9da8a5" d="M36 83h5v18h-5z"/>
        <path fill="#48758a" d="M8 24h32v7H8z"/>
        <path fill="#b8d6d9" d="M8 29h32v2H8z"/>
        <path fill="#6fb7d1" d="M3 12h42v12H3zM9 8h28v5H9z"/>
        <path fill="#9cd6e5" d="M6 12h35v3H6zM25 2h13v11H25z"/>
        <path fill="#78c1dc" d="M25 5h13v8H25z"/>
        <path fill="#84c9df" d="M1 5h24v4H1zM-2 8h5v10h-5zM1 17h24v4H1z"/>
        <path fill="#305568" d="M23 20h3v3h-3z"/>
        <path fill="#d1e1dd" d="M25 49h5v2h-5zM23 51h2v5h-2zM30 51h2v5h-2zM25 56h5v2h-5z"/>
        {/* Braided strap drapes from the neck, down and across the bottle. */}
        <path stroke="#698d98" strokeWidth="5" d="M7 27-5 43 0 57 10 69 22 77h12l11-12 5-20-4-19"/>
        <g fill="#c6dfde">{[{x:3,y:30},{x:-2,y:36},{x:-6,y:43},{x:-4,y:50},{x:0,y:57},{x:5,y:63},{x:11,y:69},{x:18,y:73},{x:25,y:75},{x:32,y:73},{x:38,y:68},{x:43,y:61},{x:46,y:53},{x:48,y:45},{x:47,y:37},{x:45,y:29}].map(({x,y})=><path key={`${x}-${y}`} d={`M${x} ${y}h5v3h-5z`}/>)}</g>
      </g>
    </g>
    <SeatedCharacter/>
    {/* Standing fan: fixed pole and enlarged oscillating head. */}
    <path fill="#b9b9ae" d="M1041 369h9v227h-9zM1022 593h46v8h-46z"/>
    <g transform="translate(1044 368) scale(1.4) translate(-1044 -368)">
      <g className="standing-fan-head" filter="url(#pixel-object-shadow)">
        <path fill="#b9b9ad" fillOpacity=".22" stroke="#d6d3c2" strokeWidth="5" d="M1017 278h51v8h12v15h8v44h-8v15h-12v8h-51v-8h-12v-15h-8v-44h8v-15h12z"/>
        <g stroke="#aaa99f" strokeWidth="2">{Array.from({length:10},(_,i)=><path key={i} d={`M1008 ${293+i*6}h70`}/>)}</g>
        <path stroke="#d6d3c2" strokeWidth="1" d="M1017 291v64m12-72v80m14-84v87m14-83v80m12-72v64"/>
        <path fill="#cecebd" d="M1033 312h23v23h-23z"/>
      </g>
    </g>
    <RoomKitten/>

  </svg>;
}

