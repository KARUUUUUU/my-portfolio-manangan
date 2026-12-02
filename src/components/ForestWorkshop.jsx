function Pine({ x, y, scale = 1, color = '#164e57' }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}><path fill="#5c4357" d="M-5-35H5V8H-5z"/><path fill={color} d="M0-124 18-98h-9l23 29H18l25 33H-43l25-33h-14l23-29h-9z"/></g>;
}

export default function ForestWorkshop() {
  return <svg className="room-art forest-art" viewBox="0 0 1100 650" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges" fill="none" aria-hidden="true">
    <defs>
      <pattern id="cabin-planks" width="90" height="27" patternUnits="userSpaceOnUse"><path fill="#704059" d="M0 0h90v27H0z"/><path stroke="#402f49" strokeWidth="3" d="M0 26h90M5 0v26"/><path stroke="#96516b" strokeWidth="2" d="M14 7h57"/></pattern>
      <pattern id="cabin-dirt" width="40" height="32" patternUnits="userSpaceOnUse"><path fill="#392f45" d="M0 0h40v32H0z"/><path fill="#55405a" d="M5 7h9v4H5zM25 22h8v4h-8z"/><path fill="#233c47" d="M0 25h9v7H0z"/></pattern>
      <pattern id="cabin-tiles" width="35" height="17" patternUnits="userSpaceOnUse"><path fill="#235d62" d="M0 0h35v17H0z"/><path stroke="#338278" strokeWidth="3" d="M0 15h35M4 0v15"/></pattern>
    </defs>
    {/* A forest clearing, rather than a room inside a window. */}
    <path fill="#192d50" d="M0 0h1100v650H0z"/><path fill="#344067" d="M0 91h1100v189H0z"/><path fill="#694671" d="M0 160h1100v118H0z"/><path fill="#b76b86" d="M0 225h1100v82H0z"/>
    <path fill="#ffd395" d="M859 57h35v7h12v12h7v35h-7v12h-12v7h-35v-7h-12v-12h-7V76h7V64h12z"/>
    <g className="drifting-cloud" fill="#c3879b" opacity=".5"><path d="M70 100h85v-9h42v9h45v13H70zM650 146h80v-10h35v10h56v11H650z"/></g>
    <path fill="#453e64" d="m0 270 80-72 66 53 102-86 104 92 79-61 116 74 126-100 135 99 100-82 95 65 97-55v183H0z"/>
    <path fill="#264756" d="m0 305 85-64 95 76 106-59 74 56 127-56 92 63 114-80 94 68 104-71 104 81 105-51v150H0z"/>
    {[40,110,196,280,369,735,815,920,1029,1090].map((x,i)=><Pine key={x} x={x} y={361+i%3*12} scale={.85+i%3*.3} color={i%2?'#1c555d':'#1b424f'}/>)}
    <g className="stars" fill="#ffe8b5">{[42,113,207,289,368,462,570,688,754,964,1040].map((x,i)=><path key={x} d={`M${x} ${30+i%4*24}h3v3h-3z`}/>)}</g>
    {/* Raised island and the little waterfall. */}
    <path fill="url(#cabin-dirt)" d="M0 467h1100v183H0z"/><path fill="#277a70" d="M0 452h1100v23H0z"/><path fill="#71bf83" d="M0 449h1100v7H0z"/><path fill="#195357" d="M0 473h1100v9H0z"/>
    <path fill="#258c9f" d="M902 453h61v197h-61z"/><path fill="#70dcc9" d="M909 453h11v197h-11zM941 453h9v197h-9z"/><g className="water-stream" stroke="#c3f1d4" strokeWidth="3"><path d="M915 472v34m16-9v50m15 11v40m-31-32v40m17 5v30"/></g><path fill="#96e5cc" d="M894 451h77v5h-77z"/>
    {[30,103,244,318,449,603,762,840,1010,1074].map((x,i)=><g key={x}><path fill="#4a9b70" d={`M${x} 449v-12h4v8h5v-17h4v21z`}/><path fill={i%2?'#f4bd70':'#d48bce'} d={`M${x+11} 432h7v7h-7z`}/></g>)}
    {/* The workshop is an open-sided cabin. */}
    <path fill="#342e47" d="M138 180h646v278H138z"/><path fill="url(#cabin-planks)" d="M149 191h625v255H149z"/>
    <path fill="#172f40" d="M109 184 203 96h502l101 88z"/><path fill="url(#cabin-tiles)" d="m125 175 80-70h497l84 70z"/><path fill="#78ba8a" d="M122 175h670v8H122z"/><path fill="#a8ce8d" d="M201 102h504v5H201z"/>
    <path fill="#a2666c" d="M146 188h13v264h-13zM766 188h13v264h-13z"/><path fill="#e4a46d" d="M159 190h4v258h-4zM764 190h4v258h-4z"/>
    <path fill="#a36868" d="M130 446h666v13H130z"/><path fill="#ebbd80" d="M130 443h666v5H130z"/><path fill="#6a4054" d="M151 459h622v13H151zM184 472h554v12H184z"/>
    {/* Large forest-facing window on the left. */}
    <path fill="#cf946c" d="M179 208h186v143H179z"/><path fill="#264456" d="M185 214h174v131H185z"/><path fill="#68749a" d="M185 214h174v58H185z"/><Pine x={223} y={345} scale={.8} color="#276167"/><Pine x={321} y={345} scale={1.05} color="#1b505a"/><path stroke="#e3ae7d" strokeWidth="5" d="M272 212v135M182 289h180"/>
    <path fill="#efbc7d" d="M172 348h201v7H172z"/>
    {/* Pinned project map, notes, and a ticking clock. */}
    <path fill="#402e46" d="M550 206h192v115H550z"/><path fill="#ba865f" d="M556 211h180v104H556z"/>
    {[0,1,2,3].map(i=><g key={i} transform={`translate(${565+i%2*84} ${220+Math.floor(i/2)*44})`}><path fill={i%2?'#e3ce97':'#a6d5b7'} d="M0 0h72v34H0z"/><path fill="#577987" d="M8 9h34v3H8zM8 17h51v2H8zM8 24h40v2H8z"/><path fill="#dc7278" d="M33 0h7v5h-7z"/></g>)}
    <path fill="#edc18a" d="M427 209h53v48h-53z"/><path fill="#3a384e" d="M433 215h41v36h-41z"/><path stroke="#f0cc98" strokeWidth="3" d="M454 220v14h12"/><path className="clock-tick" stroke="#79d9bf" strokeWidth="2" d="M454 234v-13"/>
    {/* Workbench with two screens, terminal and miniature live preview. */}
    <path fill="#f0b978" d="M199 369h355v11H199z"/><path fill="#9c5d59" d="M205 380h342v12H205zM212 392h11v51h-11zM531 392h11v51h-11z"/>
    <path fill="#183540" d="M230 279h122v80H230z"/><path fill="#80c9bc" d="M235 284h112v70H235z"/><path fill="#142f40" d="M240 289h102v59H240z"/>
    {[0,1,2,3,4,5].map(i=><g className="code-line" style={{animationDelay:`${i*.6}s`}} key={i}><path fill={i%2?'#f5bd78':'#75dfb2'} d={`M${247+i%2*8} ${298+i*7}h${[61,42,73,52,34,64][i]}v3h-${[61,42,73,52,34,64][i]}z`}/></g>)}
    <path className="terminal-cursor" fill="#e5c083" d="M249 340h5v3h-5z"/><path fill="#78a3a5" d="M282 359h16v10h-16z"/>
    <path fill="#3c485a" d="M362 293h89v65h-89z"/><path fill="#acd5b9" d="M367 298h79v54h-79z"/><path fill="#497e80" d="M372 303h69v8h-69z"/><path fill="#65a39d" d="M372 316h27v30h-27z"/><path fill="#d3ae76" d="M404 316h37v13h-37z"/><path className="preview-pulse" fill="#55ad95" d="M404 334h37v12h-37z"/><path fill="#78a3a5" d="M398 358h14v11h-14z"/>
    <path fill="#233642" d="M478 306h48v63h-48z"/><path fill="#59afa5" d="M484 312h35v51h-35z"/><path className="pc-led" stroke="#b9f6a3" strokeWidth="4" d="M492 319h18v13h-18zM492 342h18v13h-18z"/>
    <path fill="#b7d3b5" d="M251 372h99v4h-99z"/><path stroke="#477f7d" strokeWidth="2" d="M259 372v4m10-4v4m10-4v4m10-4v4m10-4v4m10-4v4m10-4v4m10-4v4"/>
    {/* Character sits at the workbench. */}
    <path fill="#242b43" d="M371 330h32v6h9v34h-48v-30h7z"/><path fill="#dd9d76" d="M397 344h13v22h-13zM408 351h7v8h-7z"/><path fill="#daab5e" d="M369 373h36v48h-36zM405 380h10v15h24v8h-34z"/><path fill="#4f6a72" d="M367 420h48v9h-11v16h-15v-15h-22z"/>
    <path fill="#467d7e" d="M352 373h31v50h-31z"/><path fill="#86bca4" d="M355 377h24v40h-24z"/><path fill="#233c4b" d="M351 424h45v7h-45zM371 431h5v13h-5zM355 443h39v4h-39z"/>
    {/* Right alcove: greenhouse, seed shelves, and bubbling terrarium. */}
    <path fill="#243e49" d="M563 334h180v97H563z"/><path fill="#5a7970" d="M570 340h167v85H570z"/><path stroke="#b3b68a" strokeWidth="4" d="M620 340v85M681 340v85M570 385h167"/>
    {[585,645,702].map((x,i)=><g key={x}><path fill="#c78363" d={`M${x} 372h18v12h-18zM${x} 413h18v11h-18z`}/><path fill={i%2?'#a5d575':'#57c894'} d={`M${x+7} 372v-23h5v23M${x} 353h9v9h-9zM${x+11} 346h9v11h-9zM${x+7} 412v-18h5v18M${x} 395h9v9h-9z`}/></g>)}
    <path fill="#e5b67d" d="M555 427h191v8H555z"/>
    <path fill="#91cbbb" d="M667 280h42v43h-42z"/><path fill="#286970" d="M672 286h32v32h-32z"/><path fill="#61ba8c" d="M672 305h32v13h-32z"/><g className="terrarium-bubbles" fill="#d3f2a8"><path d="M680 299h4v4h-4zM694 291h3v3h-3z"/></g><path fill="#d6ac73" d="M663 277h50v5h-50zM663 323h50v5h-50z"/>
    {/* Hanging lanterns and climbing vines frame the cabin. */}
    {[176,748].map(x=><g key={x}><path stroke="#2e3545" strokeWidth="3" d={`M${x} 184v32`}/><path className="lantern-halo" fill="#ffb957" opacity=".12" d={`M${x-25} 210h50v64h-50z`}/><path fill="#61474e" d={`M${x-10} 214h20v8h-20zM${x-10} 248h20v6h-20z`}/><path className="lantern-flame" fill="#ffce78" d={`M${x-8} 222h16v26h-16z`}/></g>)}
    <path stroke="#4b8e67" strokeWidth="5" d="M142 188v124M780 186v108"/>{[200,222,248,275].map(y=><g key={y} fill="#76b979"><path d={`M132 ${y}h12v8h-12zM143 ${y+11}h11v8h-11zM773 ${y-7}h12v8h-12z`}/></g>)}
    {/* Telescope, a mushroom patch, mailbox, and a roaming forest sprite. */}
    <path stroke="#75968f" strokeWidth="5" d="m851 380-23 64m23-64 24 64m-24-64v66"/><path fill="#dfb979" d="m823 365 48-23 9 19-48 23z"/><path fill="#80c8bd" d="m869 340 9-4 11 24-9 4z"/>
    <path fill="#af7963" d="M82 410h7v39h-7z"/><path fill="#d68b60" d="M64 386h42v28H64z"/><path fill="#f5c77d" d="M65 382h38v7H65z"/><path fill="#394a52" d="M71 395h24v4H71z"/><path fill="#8acc99" d="M99 376h5v20h-5zM104 376h13v9h-13z"/>
    {[39,811,994,1031].map((x,i)=><g key={x}><path fill="#e0b98c" d={`M${x+8} 433h6v15h-6z`}/><path fill={i%2?'#d9a8e8':'#ec886c'} d={`M${x} 429h23v9h-23zM${x+5} 424h13v5h-13z`}/><path fill="#ffe8ae" d={`M${x+5} 430h4v3h-4zM${x+15} 433h3v3h-3z`}/></g>)}
    <g className="forest-slime"><path fill="#73d59d" d="M950 429h8v-8h21v8h8v17h-37z"/><path fill="#abebad" d="M957 426h10v4h-10z"/><path fill="#24474e" d="M960 434h4v5h-4zM974 434h4v5h-4z"/></g>
    <g className="campfire"><path fill="#885c54" d="M38 508h48v8H38zM46 501h32v20H46z"/><path className="lantern-flame" fill="#f18b55" d="M48 500v-15h7v-12h7v9h8v-17h6v19h6v16z"/><path fill="#ffe18a" d="M58 501v-13h6v-7h5v20z"/></g>
    <path fill="#61ab82" d="M0 600h195v8H0zM989 590h111v8H989z"/><path fill="#2b5055" d="M0 608h183v42H0zM1001 598h99v52h-99z"/>
    {[60,146,269,492,722,821,1020].map((x,i)=><g className="firefly" key={x} style={{animationDelay:`${i*-.8}s`}}><path fill="#b8f290" opacity=".15" d={`M${x-5} ${290+i%3*56}h14v14h-14z`}/><path fill="#dbfa9a" d={`M${x} ${295+i%3*56}h4v4h-4z`}/></g>)}
    {/* Crystals beneath the island. */}
    {[186,397,674,826,1037].map((x,i)=><g className="crystal-glow" key={x} style={{animationDelay:`${i*.7}s`}}><path fill={i%2?'#8f79c9':'#54aeb0'} d={`M${x} ${530+i%2*38}h7v-9h7v9h7v30h-21z`}/><path fill="#b5dcbe" d={`M${x+7} ${530+i%2*38}h4v23h-4z`}/></g>)}
  </svg>;
}
