import PixelCharacter from './PixelCharacter';
import { Figures, RoomMonitor, MiniFan, ComputerTower, ClosedLaptop } from './DeskObjects';

export default function ReferenceRoom() {
  return <svg className="room-art reference-room" viewBox="0 0 1100 610" xmlns="http://www.w3.org/2000/svg" fill="none" shapeRendering="crispEdges" aria-hidden="true">
    <defs>
      <pattern id="reference-floor" width="170" height="24" patternUnits="userSpaceOnUse"><path fill="#a58b72" d="M0 0h170v24H0z"/><path stroke="#695952" strokeWidth="3" d="M0 23h170M7 0v23"/><path stroke="#c4aa89" strokeWidth="2" d="M17 7h133"/></pattern>
      <pattern id="reference-grain" width="120" height="12" patternUnits="userSpaceOnUse"><path fill="#24242c" d="M0 0h120v12H0z"/><path stroke="#161820" strokeWidth="2" d="M0 3h74m9 0h37M13 9h84"/></pattern>
      <pattern id="city-lights" width="24" height="23" patternUnits="userSpaceOnUse"><path fill="#efb36b" d="M4 4h6v7H4z"/><path fill="#a9658d" d="M15 4h4v7h-4z"/></pattern>
      <linearGradient id="rgb-ring"><stop stopColor="#60daff"/><stop offset=".3" stopColor="#b080ff"/><stop offset=".6" stopColor="#ff6bc7"/><stop offset="1" stopColor="#ffc77c"/></linearGradient>
    </defs>
    <path fill="#a18b7e" d="M0 0h1100v610H0z"/><path fill="#b49b86" d="M0 0h1100v12H0z"/><path fill="#6e5b59" d="M0 13h1100v5H0z"/>
    <path fill="url(#reference-floor)" d="M0 552h1100v58H0z"/><path fill="#dfc3a0" d="M0 534h1100v9H0z"/><path fill="#725c55" d="M0 543h1100v9H0z"/>
    {/* The same room proportions as the reference: broad window, two narrow side walls. */}
    <path fill="#665363" d="M326 38h560v380H326z"/><path fill="#e0cdb3" d="M333 43h546v367H333z"/><path fill="#272b4c" d="M342 52h528v348H342z"/><path fill="#3c3a61" d="M342 52h528v176H342z"/>
    {[{x:350,y:178,w:49},{x:408,y:98,w:49},{x:466,y:146,w:55},{x:529,y:83,w:49},{x:590,y:173,w:54},{x:651,y:114,w:67},{x:726,y:79,w:60},{x:795,y:153,w:67}].map((b,i)=><g key={b.x}><path fill={i%2?'#252943':'#2e2b48'} d={`M${b.x} ${b.y}h${b.w}v${400-b.y}h-${b.w}z`}/><path fill="url(#city-lights)" d={`M${b.x+5} ${b.y+12}h${b.w-10}v${381-b.y}h-${b.w-10}z`}/><path stroke="#665576" strokeWidth="3" d={`M${b.x+16} ${b.y}v-19`}/></g>)}
    <path fill="#c6c1e5" opacity=".1" d="m400 52 44 0-102 102v-44zm292 0h26L370 400h-26zm140 0h18L502 400h-18z"/>
    <path stroke="#d9c5ae" strokeWidth="5" d="M342 399h528"/>
    <g className="stars" fill="#dfd5b5"><path d="M372 71h4v4h-4zM500 91h3v3h-3zM614 67h4v4h-4zM807 110h3v3h-3z"/></g>
    {/* Festoon lights across the whole ceiling. */}
    <path stroke="#56495c" strokeWidth="3" d="m0 19 82 30h73l75-30 80 24h70l69-24 83 22h70l76-22 83 23h74l76-23 78 24h70l61-24"/>
    {Array.from({length:21},(_,i)=><g key={i} className="fairy-light" style={{animationDelay:`${i*.19}s`}}><path fill="#ffdc88" d={`M${13+i*52} ${i%3===0?23:36}h9v10h-9z`}/><path fill="#f5ac68" d={`M${11+i*52} ${i%3===0?26:39}h13v4h-13z`}/></g>)}
    {/* Identity plaque and six framed tools on the left. */}
    <path fill="#74546a" d="M37 80h259v66H37z"/><path fill="#e7c6a4" d="M43 74h247v65H43z"/><text fill="#58364e" x="166" y="101" textAnchor="middle" fontSize="21" fontWeight="bold" fontFamily="monospace">KARL MANANGAN</text><text fill="#744865" x="166" y="124" textAnchor="middle" fontSize="17" fontWeight="bold" fontFamily="monospace">KAIRUNAUGHT</text>
    {['JS','RE','CSS','GIT','UI','QA'].map((s,i)=><g key={s} transform={`translate(${57+i%2*127} ${181+Math.floor(i/2)*102})`}><path fill="#735565" d="M0 0h91v85H0z"/><path fill="#d1b397" d="M5 4h81v74H5z"/><path fill={['#ebc55c','#79c3ca','#6699cf','#ad86cb','#d79b9b','#85b990'][i]} d="M10 9h71v64H10z"/><text x="45" y="51" fill="#293144" fontSize="27" textAnchor="middle" fontFamily="monospace" fontWeight="bold">{s}</text></g>)}
    {/* Right bookcase: plants, fish tank, books, and small display pieces. */}
    <path fill="#d1bfa7" d="M919 281h163v269H919z"/><path fill="#6c5962" d="M925 289h151v252H925z"/>
    {[141,249,376,466,541].map(y=><g key={y}><path fill="#76606a" d={`M914 ${y}h174v8H914z`}/><path fill="#e5ccb0" d={`M912 ${y-5}h178v6H912z`}/></g>)}
    {[939,991,1043].map((x,i)=><g key={x}><path fill="#bc7d6b" d={`M${x} 116h24v20h-24z`}/><path fill={i%2?'#79ae78':'#5f9c83'} d={`M${x+9} 116V85h5v31M${x} 90h10v15h-10zM${x+14} 78h10v18h-10z`}/></g>)}
    <path fill="#365b6c" d="M932 178h138v64H932z"/><path fill="#83c6b5" d="M938 184h126v52H938z"/><path fill="#448d8d" d="M938 226h126v10H938z"/><g className="fish"><path fill="#f8cd7c" d="M978 201h17v10h-17zM971 199h7v14h-7z"/><path fill="#3f5361" d="M991 203h3v3h-3z"/></g><path fill="#65a277" d="M1045 235v-22h5v-8h5v30z"/>
    {Array.from({length:8},(_,i)=><g key={i}><path fill={['#8bb8b5','#c694a5','#e8bb76','#828bb6'][i%4]} d={`M${935+i*17} ${485+i%3*9}h12v49h-12z`}/><path fill="#e6d7b6" d={`M${938+i*17} 520h5v3h-5z`}/></g>)}
    <path fill="#b7b0b0" d="M937 300h53v62h-53z"/><path fill="#8997ae" d="M943 306h41v50h-41z"/><path fill="#cdb79c" d="M1005 300h57v62h-57z"/><path fill="#a07d86" d="M1012 307h43v48h-43z"/>
    <g transform="translate(300 122) scale(.62)"><Figures/></g>
    {/* Black desk and preserved personal objects, placed like the reference. */}
    <path fill="url(#reference-grain)" d="M328 401h561v18H328z"/><path fill="#131c25" d="M338 419h12v139h-12zM871 419h12v139h-12zM350 541h521v9H350z"/>
    <path stroke="#26313e" strokeWidth="9" d="M730 357v29l43 18"/>
    <g transform="translate(442 214) scale(.58)"><RoomMonitor/></g>
    <g transform="translate(510 206) scale(.4)"><ComputerTower/></g>
    <g transform="translate(324 151) scale(.6)"><ClosedLaptop/></g>
    <g transform="translate(325 147) scale(.58)"><MiniFan/></g>
    <path fill="#257b73" d="M555 403h219v8H555z"/><path fill="#1a2230" d="M579 402h119v7H579z"/><path fill="#e8c052" d="M615 405h46v3h-46z"/>
    <g transform="translate(78 70) scale(.82)"><PixelCharacter/></g>
    {/* Floor details finish the edge-to-edge room. */}
    {[48,113,185].map((x,i)=><g key={x}><path fill="#70516a" d={`M${x} 542h43v34h-43z`}/><path fill={i===1?'#b28dc0':'#80b98b'} d={`M${x-4} 528h15v-12h20v12h16v27h-51z`}/><path fill="#b4d398" d={`M${x+6} 526h8v13h-8z`}/></g>)}
    <path fill="#d9c09d" d="M772 547h75v27h-75zM765 531h26v24h-26z"/><path fill="#ae806b" d="M764 524h7v16h-7zM785 524h7v16h-7zM811 547h15v24h-15z"/><path stroke="#514855" strokeWidth="2" d="M770 542h5m8 0h5"/><text className="cat-zzz" x="805" y="528" fontSize="17" fontFamily="monospace" fill="#efe1b9">z z</text>
    <path fill="#5c465f" d="M267 552h62v31h-62zM276 539h44v13h-44z"/><path fill="#ac7da0" d="M278 557h40v18h-40z"/>
  </svg>;
}
