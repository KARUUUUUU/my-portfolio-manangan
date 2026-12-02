const letters = {
  M: ['10001','11011','10101','10001','10001','10001','10001'],
  a: ['00000','00000','01110','00001','01111','10001','01111'],
  n: ['00000','00000','11110','10001','10001','10001','10001'],
  g: ['00000','01111','10001','10001','01111','00001','01110'],
};

function Surname() {
  return <g transform="translate(484 488) scale(1.9)" fill="#f1c75e">
    {'Manangan'.split('').map((letter,i)=><g key={i} transform={`translate(${i*6} 0)`}>
      {letters[letter].flatMap((row,y)=>row.split('').map((bit,x)=>bit==='1'?<path key={`${x}-${y}`} d={`M${x} ${y}h1v1h-1z`}/>:null))}
    </g>)}
  </g>;
}

export default function PixelCharacter() {
  return <g className="pixel-character">
    {/* Low chair back leaves the shirt lettering visible. */}
    <path fill="#17212b" d="M464 554h127v12h12v90H451v-88h13z"/>
    <path fill="#596151" d="M465 564h122v82H460v-69h5z"/>
    <path fill="#76816a" d="M465 567h5v70h-5zM580 569h6v68h-6z"/>
    <path fill="#222b32" d="M457 649h144v9H457zM520 658h12v22h-12z"/>
    {/* Arms reach forward to the desk; purple sleeves remain visible. */}
    <g className="character-hands"><path fill="#321d4e" d="M471 453h-17v-8h-21v13h8v17h31zM576 451h19v-8h22v13h-10v20h-31z"/>
      <path fill="#bc8b70" d="M431 440h17v10h-17zM605 439h17v11h-17z"/>
      <path fill="#e3b391" d="M433 437h12v6h-12zM607 436h12v6h-12z"/>
    </g>
    {/* Back of the dark purple tee, with stitched side shadows. */}
    <path fill="#241337" d="M487 444h75v7h18v12h8v79h-11v13H472v-13h-9v-79h8v-12h16z"/>
    <path fill="#3d235d" d="M487 452h76v9h14v79H474v-76h13z"/>
    <path fill="#4d2d6e" d="M489 460h66v9h-66zM479 473h4v49h-4z"/>
    <path fill="#2d1945" d="M564 468h8v69h-8zM482 532h82v10h-82z"/>
    <path fill="#bb8a73" d="M511 436h27v14h-27z"/>
    <path fill="#1e132d" d="M505 446h39v8h-39z"/>
    <Surname/>
    {/* Logo translated into a stepped pixel silhouette: silver shell, purple cross-band,
        black visor, and the large concentric left earpiece. */}
    <g className="character-helmet">
      <path fill="#10131e" d="M490 348h62v7h15v10h11v16h8v36h-7v16h-13v10h-17v7h-56v-7h-15v-11h-11v-17h-7v-35h7v-15h10v-10h13z"/>
      <path fill="#858fa6" d="M492 355h57v7h15v12h10v17h5v23h-7v15h-12v10h-15v6h-48v-7h-14v-11h-10v-17h-6v-25h7v-15h12v-9h6z"/>
      <path fill="#dbe1eb" d="M497 357h48v6h15v10h9v15h-17v-8h-14v-9h-20v-8h-21z"/>
      <path fill="#f4f3f1" d="M501 357h37v4h-37zM548 366h10v5h-10z"/>
      <path fill="#4b32a5" d="M490 364h12v10h8v17h7v23h11v13h15v8h13v5h-15v-5h-16v-11h-12v-17h-10v-24h-7v-12h-6z"/>
      <path fill="#9d6bea" d="M489 364h5v8h7v14h6v19h5v15h10v9h15v7h-7v-5h-13v-9h-10v-16h-5v-19h-6v-14h-7z"/>
      <path fill="#11151f" d="M523 391h43v8h7v21h-9v11h-18v-6h-14v-12h-9z"/>
      <path fill="#232638" d="M529 394h32v7h8v10h-9v-6h-18v-6h-13z"/>
      <path fill="#bfc5d8" d="M570 401h4v15h-4z"/>
      <path fill="#6f48d2" d="M507 391h10v-7h19v-5h27v6h9v8h-11v-5h-24v5h-19v6h-11z"/>
      <path fill="#c58cf4" d="M516 385h20v-5h27v4h-27v5h-20z"/>
      <path fill="#161b28" d="M474 379h19v6h10v28h-8v9h-20v-7h-8v-27h7z"/>
      <path fill="#e0e4e8" d="M477 383h14v7h7v19h-7v8h-14v-7h-6v-20h6z"/>
      <path fill="#69758f" d="M479 389h11v6h4v11h-5v6h-10v-6h-4v-11h4z"/>
      <path fill="#20283b" d="M481 394h7v12h-7z"/><path fill="#eef0eb" d="M482 396h5v7h-5z"/>
      <path fill="#c9cfdd" d="M486 426h13v8h19v6h-19v-6h-13z"/>
    </g>
    {/* Fluffy blanket over lap and legs: irregular tufts, shaded folds, rosette spots. */}
    <path fill="#75563e" d="M478 537h98v7h15v15h8v23h-5v18h7v18h-7v30h-9v9H468v-8h-10v-28h5v-19h-6v-20h6v-25h8v-13h7z"/>
    <path fill="#c59c68" d="M481 541h89v8h17v17h7v19h-5v18h6v17h-7v26h-9v6H474v-9h-10v-20h5v-20h-6v-18h6v-22h9v-15h3z"/>
    <path fill="#dfbb84" d="M486 543h43v9h-13v13h-22v9h-16v-14h8zM477 586h12v19h-12zM473 625h11v18h-11z"/>
    <path fill="#a77d51" d="M550 548h10v24h7v29h-7v28h-7v18h-8v-27h7v-24h-5v-25h3zM508 567h6v31h-6v23h-5v23h-6v-29h6v-22h5z"/>
    {[{x:489,y:556},{x:532,y:556},{x:567,y:573},{x:480,y:594},{x:519,y:583},{x:542,y:610},{x:575,y:620},{x:488,y:628},{x:523,y:636}].map(({x,y},i)=><g key={x+':'+y} transform={`translate(${x} ${y})`}><path fill="#4b382d" d="M0 3h4V0h8v4h4v8h-4v4H4v-4H0z"/><path fill="#9b7046" d="M4 4h8v8H4z"/><path fill="#cfaa74" d={i%2?'M9 0h7v5H9z':'M0 8h5v8H0z'}/></g>)}
    <g fill="#ede0ba"><path d="M480 541h7v3h-7zM495 538h8v4h-8zM515 540h8v4h-8zM542 539h8v5h-8zM562 543h9v4h-9zM581 551h6v5h-6zM464 579h4v7h-4zM590 601h4v6h-4zM471 647h7v5h-7zM493 650h8v4h-8zM518 649h7v5h-7zM546 650h7v4h-7zM574 648h7v4h-7z"/></g>
  </g>;
}

export function PixelHelmet(){return (<g className="character-helmet">
      <path fill="#10131e" d="M490 348h62v7h15v10h11v16h8v36h-7v16h-13v10h-17v7h-56v-7h-15v-11h-11v-17h-7v-35h7v-15h10v-10h13z"/>
      <path fill="#858fa6" d="M492 355h57v7h15v12h10v17h5v23h-7v15h-12v10h-15v6h-48v-7h-14v-11h-10v-17h-6v-25h7v-15h12v-9h6z"/>
      <path fill="#dbe1eb" d="M497 357h48v6h15v10h9v15h-17v-8h-14v-9h-20v-8h-21z"/>
      <path fill="#f4f3f1" d="M501 357h37v4h-37zM548 366h10v5h-10z"/>
      <path fill="#4b32a5" d="M490 364h12v10h8v17h7v23h11v13h15v8h13v5h-15v-5h-16v-11h-12v-17h-10v-24h-7v-12h-6z"/>
      <path fill="#9d6bea" d="M489 364h5v8h7v14h6v19h5v15h10v9h15v7h-7v-5h-13v-9h-10v-16h-5v-19h-6v-14h-7z"/>
      <path fill="#11151f" d="M523 391h43v8h7v21h-9v11h-18v-6h-14v-12h-9z"/>
      <path fill="#232638" d="M529 394h32v7h8v10h-9v-6h-18v-6h-13z"/>
      <path fill="#bfc5d8" d="M570 401h4v15h-4z"/>
      <path fill="#6f48d2" d="M507 391h10v-7h19v-5h27v6h9v8h-11v-5h-24v5h-19v6h-11z"/>
      <path fill="#c58cf4" d="M516 385h20v-5h27v4h-27v5h-20z"/>
      <path fill="#161b28" d="M474 379h19v6h10v28h-8v9h-20v-7h-8v-27h7z"/>
      <path fill="#e0e4e8" d="M477 383h14v7h7v19h-7v8h-14v-7h-6v-20h6z"/>
      <path fill="#69758f" d="M479 389h11v6h4v11h-5v6h-10v-6h-4v-11h4z"/>
      <path fill="#20283b" d="M481 394h7v12h-7z"/><path fill="#eef0eb" d="M482 396h5v7h-5z"/>
      <path fill="#c9cfdd" d="M486 426h13v8h19v6h-19v-6h-13z"/>
    </g>);}
