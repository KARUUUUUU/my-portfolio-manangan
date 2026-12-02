export default function SeatedCharacter() {
  return <g transform="translate(766 350) scale(-3.2 3.2)">
    {/* Soft stepped contact shadow anchors the chair and feet to the floor. */}
    <path fill="#6c6266" fillOpacity=".18" d="M0 103h52v2h7v3H-5v-3h5z"/>
    {/* A mirrored side/back silhouette: head turned left, tall chair behind the back. */}
    <g transform="translate(-22 -2)">
    {/* Far leg rests separately on the floor. */}
    <path fill="#62666b" d="M23 64h20v3h16v13H48v-5H25z"/>
    <path fill="#969a9e" d="M33 66h10v3h11v4H43v-3H33z"/>
    <path fill="#bb856a" d="M49 80h7v10h-3v7h-6v-8h2z"/>
    <path fill="#d69c7a" d="M47 95h6v4h9v4H47z"/>
    <path fill="#a87059" d="M48 102h14v1H48z"/>
    </g>
    {/* Far right arm stays behind the torso, with its hand on the mouse. */}
    <g className="mouse-hand-motion">
    <path fill="#bc866b" d="M27 34h14v3H27z"/>
    <path fill="#17212a" d="M40 34h9v3h-9zM42 33h5v1h-5z"/>
    <path fill="#dca183" d="M38 32h7v3h-7z"/>
    <path fill="#edb596" d="M40 31h4v2h-4z"/>
    <path fill="#ad745c" d="M44 33h2v2h-2z"/>
    </g>
    <g transform="rotate(-14 27 27)">
    <g className="character-yawn-head">
    {/* Hair wraps around the back of the head, with a small side-facing face. */}
    <path fill="#171820" d="M12 2h6V0h13v3h5v5h3v13h-4v5H19v-3h-6v-5h-3V8h2z"/>
    <path fill="#252630" d="M14 5h5V3h11v3h5v6H23v5H13V9h1z"/>
    <path fill="#393a45" d="M18 4h9v3h-9zM31 8h4v5h-4z"/>
    {/* Broad crown light and a dark rear plane give the head a rounded volume. */}
    <path fill="#45434d" d="M16 5h4v3h-4zM22 3h5v2h-5zM28 7h4v3h-4z"/>
    <path fill="#30303b" d="M13 10h5v7h-5zM18 8h4v4h-4zM24 11h4v3h-4z"/>
    <path fill="#10121b" d="M12 17h6v4h5v5h-4v-3h-6v-5h-1zM21 21h5v4h-5z"/>
    <path fill="#dfa17d" d="M27 12h9v5h3v3h-3v6h-9v-4h-4v-8h4z"/>
    <path fill="#efb897" d="M29 14h5v9h-5z"/>
    <path fill="#b67b61" d="M23 16h4v5h-4zM27 26h6v5h-6z"/>
    <path fill="#f6c5a0" d="M29 14h3v3h-3zM33 18h3v2h-3z"/>
    <path fill="#a76655" d="M26 22h4v3h5v2h-8zM24 17h2v3h-2z"/>
    <g className="character-yawn-eye"><g className="character-eye"><path fill="#302e37" d="M34 15h2v2h-2z"/></g></g>
    <g className="character-yawn-mouth"><path fill="#693e3d" d="M32 20h3v5h-3z"/><path fill="#dc978c" d="M32 23h2v2h-2z"/></g>
    </g>
    </g>
    {/* Torso leans forward slightly, with the back hidden by the gaming chair. */}
    <path fill="#352046" d="M18 30h14v3h5v10h2v11h-4v13H19V52h-3V36h2z"/>
    <path fill="#634082" d="M23 31h8v4h4v12h-3v16H23z"/>
    <path fill="#8b61a3" d="M24 32h7v3h-7zM31 36h3v8h-3z"/>
    <path fill="#4b2a66" d="M20 36h4v25h-4zM29 51h5v12h-5z"/>
    <path fill="#281b3c" d="M24 62h11v5H24z"/>
    <path fill="#795294" d="M25 46h4v3h-4zM26 54h4v2h-4z"/>
    {/* Bent thighs emerge from the seat and the nearer knee drops vertically. */}
    <path fill="#8a8e93" d="M20 66h17v3h9v13H34v-5H26v-4h-6z"/>
    <path fill="#acafb0" d="M27 68h10v3h6v5h-9v-3h-7z"/>
    <path fill="#696d73" d="M34 79h12v3H34zM31 70h2v6h-2z"/>
    <path fill="#c4c4bf" d="M29 68h8v2h-8zM39 72h4v2h-4z"/>
    <path fill="#50535d" d="M28 74h6v3h-6zM35 78h9v2h-9z"/>
    <path fill="#757983" d="M35 71h2v6h-2z"/>
    <path fill="#d69c7a" d="M35 82h7v14h-7z"/>
    <path fill="#b97e63" d="M40 83h2v13h-2z"/>
    <path fill="#edb996" d="M35 83h3v7h-3z"/>
    <path fill="#a76f5b" d="M35 82h7v2h-7z"/>
    <path fill="#d69c7a" d="M35 95h7v6h-7z"/>
    <path fill="#e0aa88" d="M35 100h7v2h7v4H35z"/>
    <path fill="#b97e63" d="M35 105h14v1H35z"/>
    {/* Swept high back, side wings, piping and narrow seat match the reference chair angle. */}
    <path fill="#0e141c" d="M5 24h15v3h5v7h4v37h-4v6H-2V40h2v-9h3v-5h2z"/>
    {/* Chair back has a broad rear cushion and a separate, darker side bolster. */}
    <path fill="#29323e" d="M5 28h13v4h4v37H2V41h1v-8h2z"/>
    <path fill="#414b57" d="M5 32h3v34H5z"/>
    <path fill="#1b222f" d="m19 29 9 7v34l-5 6h-6v-6h5V37h-3z"/>
    <path fill="#56616c" d="M22 35h2v18h-2zM23 56h2v10h-2z"/>
    <path fill="#0b101a" d="M27 38h2v30h-2zM2 69h20v4H2z"/>
    <path fill="#101923" d="M10 34h7v5h-7zM5 57h16v5H5z"/>
    <path fill="#59616a" d="M1 42h1v27H1zM25 40h1v29h-1z"/>

 
   <path fill="#101923" d="M1 75h33v4H1z"/>
    <path fill="#4b555d" d="M3 75h27v1H3z"/>
    <path fill="#263340" d="M3 77h28v3H3z"/>
    <path fill="#101822" d="M28 75h5v4h-5z"/>
    <path fill="#1b242e" d="M17 79h4v20h-4zM5 99h29v3H5z"/>
    <path fill="#52606b" d="M18 81h1v17h-1z"/>
    <path fill="#111923" d="M2 101h6v4H2zM16 102h5v4h-5zM32 101h5v4h-5z"/>
    {/* Left arm rests beside the torso. */}
    <path fill="#60407e" d="M25 38h6v11h-6z"/>
    <path fill="#8b61a3" d="M25 39h2v7h-2z"/>
    <path fill="#39254e" d="M25 47h6v2h-6z"/>
    <path fill="#b57c63" d="M26 49h4v16h-4z"/>
    <path fill="#e4ad89" d="M26 50h2v12h-2z"/>
    <path fill="#e0a383" d="M26 63h5v5h-5z"/>
    <path fill="#19232e" d="M23 57h10v3H23zM25 60h2v14h-2z"/>
  </g>;
}
