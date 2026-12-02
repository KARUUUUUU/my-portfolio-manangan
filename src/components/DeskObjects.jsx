function RgbFan({ x, y, size = 1 }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}><path fill="#131923" d="M-29-36h58v7h7v58h-7v7h-58v-7h-7v-58h7z"/><g className="rgb-cycle"><path stroke="url(#rgb-ring)" strokeWidth="7" d="M-15-25h30v5h10v10h5v20h-5v10H15v5h-30v-5h-10V10h-5v-20h5v-10h10z"/><g className="case-blades"><path fill="#73b9f2" d="M0-4-15-22h16l9 13z"/><path fill="#d579d2" d="m4 0 18-15v16l-13 9z"/><path fill="#efaa72" d="m0 4 15 18H-1L-10 9z"/><path fill="#b58be7" d="m-4 0-18 15V-1l13-9z"/></g></g><path fill="#d1d4e5" d="M-5-6H5v12H-5z"/><path fill="#262735" d="M-3-4h6v8h-6z"/></g>;
}

export function Figures() {
  return <g>
    {/* One low, open acrylic bridge, as in the close-up. */}
    <path fill="#d1e0d6" fillOpacity=".1" stroke="#c5d0c6" strokeOpacity=".65" strokeWidth="1.5" d="m247 368 405-3 10 9-415 3zM252 377h5v36h-5zM651 374h5v39h-5z"/>
    <path stroke="#e1e7d9" strokeOpacity=".65" strokeWidth="1" d="M254 379v27m399-29v30M260 369l381-2"/>
    {/* Skullpanda box: open black flaps and a tall illustrated front. */}
    <path fill="#20252c" d="M184 293h63v82h-63z"/><path fill="#151d24" d="m247 293 14 7v74l-14 1zM184 293l9-17h44l10 17z"/><path fill="#30353b" d="M194 278h41v16h-41z"/><path fill="#4c555c" d="M188 300h55v65h-55z"/><path fill="#282d37" d="M195 315h39v38h-39z"/><path fill="#9d9992" d="M202 321h25v23h-25z"/><path fill="#c5b3a3" d="M207 326h16v15h-16z"/><path fill="#3c3d46" d="M206 318h19v8h-19zM209 332h3v3h-3zM219 332h3v3h-3z"/><path fill="#6e747b" d="M202 345h25v13h-25z"/><path fill="#a7a6a0" d="M188 302h8v6h-8zM234 350h9v11h-9z"/><text x="215" y="312" textAnchor="middle" fontSize="5.5" fontFamily="monospace" fill="#e0d8c3">SKULLPANDA</text><text x="215" y="370" textAnchor="middle" fontSize="5" fontFamily="monospace" fill="#bcb9ae">CHAPTER VIII</text>
    {/* Hirono wears an oversized tan leaf-like coat. */}
    <g transform="translate(274 313)"><path fill="#81705a" d="M0 8h5V1h8v-4h17v5h9v8h5v15H0z"/><path fill="#b0a087" d="M6 3h7v6H6zM18 0h7v5h-7zM29 5h9v7h-9z"/><path fill="#ceb497" d="M7 15h30v22H7z"/><path fill="#8c7860" d="M8 17h5v8H8zM26 18h5v8h-5z"/><path fill="#4d4841" d="M10 25h3v3h-3zM28 25h3v3h-3z"/><path fill="#b9a078" d="m1 35 18 10 20-12 7 11-9 11v8H4V53l-9-12z"/><path stroke="#827357" strokeWidth="2" d="m3 39 16 16 5-15m-4 15 14-11"/><path fill="#a58e6c" d="M7 59h12v5H7zM25 59h10v5H25z"/></g>
    {/* Gear 5 figure floats on a slender blue display support. */}
    <g transform="translate(349 319)"><path fill="#244452" d="M14 41h4v14h-4zM2 54h32v5H2z"/><path fill="#eee8d4" d="M8 4h5v-7h9v-5h7v5h6v8h5v10H9z"/><path fill="#d9b08a" d="M16 9h17v13H16z"/><path fill="#554241" d="M19 16h9v3h-9z"/><path fill="#f6e9ce" d="M12 23h17v15H12zM1 17h11v7H1zM29 19h13v7H29z"/><path fill="#d6ab80" d="M-3 17h6v6h-6zM41 17h6v6h-6z"/><path fill="#c5a079" d="m12 37-10 8 4 5 14-9 13 7 4-6-13-8z"/><path fill="#8b689f" d="M11 31h20v6H11z"/><path stroke="#efead9" strokeWidth="3" d="M4 10H0V3h8m30 9h9v-7h-5"/></g>
    {/* Seated cat: a large round head and pointed red-lined ears, not a waving paw. */}
    <g transform="translate(407 306)"><path fill="#e3dfce" d="M0 17V0h7l10 11h19L47 0h7v18h5v28h-5v10H0V46h-5V21h5z"/><path fill="#ac6959" d="M5 5h3l8 13H5zM48 6h2v12H39z"/><path fill="#faf0dc" d="M4 24h47v23H4z"/><path fill="#31363b" d="M5 28h15v10H5zM34 28h15v10H34z"/><path fill="#e3dfce" d="M8 27h10v3H8zM36 27h10v3H36z"/><path fill="#e6dfc7" d="M10 29h3v8h-3zM39 29h3v8h-3z"/><path fill="#30343a" d="M24 39h7v4h-7z"/><path stroke="#55534a" strokeWidth="1" d="M27 43v4l-6 3m6-3 6 3M0 39h10M0 43h9m37-4h11m-10 4h10"/><path fill="#eee5cd" d="M8 56h39v17H8zM2 59h9v15H2zM44 59h9v15h-9z"/><path fill="#91594c" d="M9 55h37v4H9z"/><path fill="#d8b460" d="M21 60h14v16H21z"/><path stroke="#64513f" strokeWidth="1" d="M24 64h8m-4-2v11m-4-4h8"/><path fill="#f3e7cf" d="m18 73 13 4-4 5-14-6z"/></g>
    {/* The additional round portrait and black-hatted figure visible in the photo. */}
    <g transform="translate(485 323)"><path fill="#bea47e" d="M0 9h6V2h21v7h6v29h-6v6H6v-6H0z"/><path fill="#c19d76" d="M8 17h20v19H8z"/><path fill="#8f644a" d="M14 16h15v15h-8v-6h-7z"/><path stroke="#b5b7ab" strokeWidth="2" d="M16 44v10m-9 3h20m-20-8 9 5 10-6"/></g>
    <g transform="translate(536 310)"><path fill="#222b30" d="m1 10 43-5 2 7-44 6zM9-2h25v12H9z"/><path fill="#a68b65" d="M9 5h25v5H9z"/><path fill="#d7b490" d="M10 17h24v17H10z"/><path fill="#3e3432" d="M14 23h4v4h-4zM27 23h4v4h-4z"/><path fill="#273332" d="M10 35h26v23H10zM5 37h5v19H5zM36 37h5v19h-5z"/><path fill="#b5ad7b" d="M14 38h4v5h-4z"/><path fill="#383e3c" d="M4 58h40v7H4z"/></g>
    {/* Small pieces beneath the transparent bridge. */}
    <path fill="#8a8d86" d="M292 382h25v25h-25z"/><path fill="#303d3f" d="M295 389h8v3h-8zM308 389h7v3h-7z"/><path fill="#526e71" d="M515 383h22v24h-22z"/><path fill="#a7c6c7" d="M518 384h16v11h-16z"/><path stroke="#9db8b4" strokeWidth="2" d="M520 382v-8m6 8v-10m6 10v-8"/>
  </g>;
}


export function RoomMonitor(){return <g>    <g transform="translate(0 -64)">
    {/* Large monitor. It floats on the arm, with no pedestal stand. */}
    <path fill="#101820" d="M300 146h388v233H300z"/><path fill="#424047" d="M304 149h380v226H304z"/><path fill="#18333b" d="M310 155h368v211H310z"/>
    <path fill="#345563" d="M310 155h368v17H310z"/><g fill="#e5b077"><path d="M317 161h5v5h-5z"/><path fill="#82bca5" d="M326 161h5v5h-5z"/><path fill="#c899ba" d="M335 161h5v5h-5z"/></g>
    <path fill="#23323d" d="M316 179h47v175h-47zM369 179h235v175H369zM610 179h61v175h-61z"/><path fill="#659688" d="M324 189h28v3h-28zM324 200h21v3h-21zM329 211h22v3h-22zM329 222h16v3h-16z"/>
    {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=><g key={i} className="code-line" style={{animationDelay:`${i*.3}s`}}><path fill="#6b858a" d={`M377 ${188+i*10}h5v3h-5z`}/><path fill={['#83ceaf','#d4a4d1','#edc77e','#89b8dd'][i%4]} d={`M${393+i%3*9} ${188+i*10}h${[112,65,143,97,128,53][i%6]}v3h-${[112,65,143,97,128,53][i%6]}z`}/><path fill="#789d9b" d={`M${557+i%2*7} ${188+i*10}h22v3h-22z`}/></g>)}
    <g fill="#a2af9b">{[0,1,2,3,4,5,6,7].map(i=><path key={i} d={`M617 ${191+i*13}h${24+i%3*7}v3h-${24+i%3*7}z`}/>)}</g><path className="terminal-cursor" fill="#ffe0a1" d="M404 342h6v5h-6z"/><path fill="#567a7c" d="M310 357h368v9H310z"/><path fill="#a7bab0" d="M480 369h32v2h-32z"/>
    {/* Hedwig on the top bezel, with a soft white body and yellow eyes. */}
    <g className="hedwig"><path fill="#c8c9c3" d="M458 112h5V91h6V80h35v8h8v24h6v24h-8v10h-44v-10h-8z"/><path fill="#f0eee0" d="M468 93h35v41h-35zM476 83h19v10h-19z"/><path fill="#a3aaa9" d="M458 112h9v24h-9zM506 111h12v21h-12z"/><path fill="#758285" d="M468 96h12v16h-12zM489 96h13v16h-13z"/><path fill="#e2cf76" d="M471 98h7v11h-7zM491 98h8v11h-8z"/><path fill="#202e39" d="M474 99h4v9h-4zM494 99h4v9h-4z"/><path fill="#7c8585" d="M481 110h7v8h-7z"/><path fill="#aeb6b0" d="M475 122h3v4h-3zM491 124h3v4h-3zM483 130h3v4h-3z"/><path fill="#333d42" d="M468 142h11v5h-11zM490 142h11v5h-11z"/></g>
    </g>
</g>;}
export function MiniFan(){return <g>    {/* Blue mini desk fan in front of the display base. */}
    <path fill="#517d99" d="M437 391h15v34h-15z"/><path fill="#6fa1ba" d="M429 421h32v15h-32zM425 433h40v7h-40z"/>
    <path fill="#284c64" d="M417 349h56v7h7v34h-7v7h-56v-7h-7v-34h7z"/><path stroke="#7baec5" strokeWidth="6" d="M425 348h40v6h10v11h6v16h-6v10h-10v6h-40v-6h-10v-10h-6v-16h6v-11h10z"/>
    <g className="desk-fan-blades" fill="#5386a3"><path d="M442 369v-17h10l9 9-12 12zM449 374h18v11h-14l-9-8zM442 378v13h-12v-11l10-9zM438 372h-15v-11h12l9 10z"/></g><path stroke="#91b6c6" strokeWidth="1" d="M419 358l52 28m-47-34 44 39m-35-42 25 45m-13-47v48m-26-9 52-28m-47 33 44-39m-35 42 25-45"/><path fill="#132e45" d="M439 366h12v13h-12z"/>
</g>;}
export function ComputerTower(){return <g>    {/* Consistent three-quarter case: top, narrow glass side, broad front glass, mesh edge. */}
    <g className="pc-case">
      <path fill="#121a23" stroke="#0d151c" strokeWidth="3" d="m725 230 80 25v225l-80-25z"/>
      <path fill="#2c3441" d="m725 230 151 0 84 25H805z"/>
      <path stroke="#535c66" strokeWidth="2" d="m733 232 73 23h145"/>
      <path fill="#222e3d" d="m732 243 65 20v200l-65-19z"/>
      <path fill="#3d4e5c" fillOpacity=".3" d="m737 253 55 17v183l-55-17z"/>
      <path stroke="#647383" strokeOpacity=".45" strokeWidth="1.5" d="m733 244 63 20v196l-63-18z"/>
      <g transform="translate(766 297) skewY(17) scale(.65 .82)"><RgbFan x={0} y={0}/></g>
      <path fill="#1b212b" d="m744 343 38 10v43l-38-10z"/>
      <path stroke="#76667f" strokeWidth="3" d="m750 346 26 8v28l-22-6v34l29 8"/>
      <path fill="#555162" d="m740 399 47 13v9l-47-13z"/>
      <path className="rgb-cycle" fill="#8fe8cb" d="m746 403 35 10v3l-35-10z"/>
      <path fill="#16202b" d="M805 255h155v225H805z"/>
      <path fill="#303546" d="M814 263h125v207H814z"/>
      <path fill="#192330" d="M820 269h113v196H820z"/>
      <RgbFan x={877} y={300} size={.86}/>
      <RgbFan x={877} y={369} size={.86}/>
      <RgbFan x={877} y={438} size={.86}/>
      <path fill="#8493b1" fillOpacity=".075" d="M816 264h119v204H816z"/>
      <path fill="#b9ced7" fillOpacity=".1" d="m819 268 13 0 102 125v24z"/>
      <path stroke="#627182" strokeOpacity=".7" strokeWidth="2" d="M813 263h125v207H813z"/>
      <path fill="#131d28" d="M941 255h19v225h-19z"/>
      {Array.from({length:27},(_,i)=><g key={i} fill="#48505e"><path d={`M946 ${267+i*7}h2v2h-2zM953 ${270+i*7}h2v2h-2z`}/></g>)}
      <path fill="#101923" d="M800 253h8v229h-8zM805 473h155v9H805z"/>
      <path fill="#65707b" d="M802 258h2v213h-2z"/>
      <path fill="#e1c870" d="M817 266h12v12h-12z"/><path fill="#c66168" d="M820 264h10v8h-10z"/><path fill="#35333b" d="M819 272h6v4h-6z"/>
      <path fill="#8ea3ae" d="M894 242h10v3h-10z"/><path className="terminal-cursor" fill="#64c7f1" d="M913 246h7v3h-7z"/>
      <path fill="#10171e" d="M736 453h14v9h-14zM815 480h15v7h-15zM937 480h15v7h-15z"/>
    </g>
</g>;}
export function ClosedLaptop(){return <g>    {/* Closed MacBook on the left, with its stickers and thin closed lid. */}
    <path fill="#48494c" d="m139 406 142-19 51 48-158 24z"/><path fill="#6b6a68" d="m140 403 140-19 50 46-157 24z"/><path fill="#282b31" d="m173 454 157-24v5l-157 24z"/>
    <g fill="#b5a58c"><path d="m167 404 22-3 9 8-23 4zM214 398l19-2 10 8-20 3zM239 416l28-4 9 8-29 4zM192 431l21-3 7 7-21 3z"/></g><path fill="#d2b9a0" d="m206 411 12-1 6 6-13 2z"/><path fill="#a4b6ad" d="m280 423 13-2 5 5-13 2z"/>
</g>;}