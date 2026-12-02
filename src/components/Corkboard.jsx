export default function Corkboard() {
  return <g transform="translate(-160 117)" filter="url(#pixel-wall-shadow)">
    <defs><pattern id="cork-grain" width="11" height="9" patternUnits="userSpaceOnUse"><path fill="#a78153" d="M0 0h11v9H0z"/><path fill="#80613e" d="M1 2h3v2H1zM7 6h2v2H7z"/><path fill="#c49d66" d="M6 1h3v2H6zM2 7h2v1H2z"/></pattern></defs>
    <path stroke="#3a3b51" strokeWidth="2" d="M18 0h141"/>
    <path fill="#776040" d="M0 4h180v218H0z"/>
    <path fill="#ba9e65" d="M3 5h174v213H3z"/>
    <path fill="url(#cork-grain)" d="M9 12h162v198H9z"/>
    <path fill="#d4bb7d" d="M3 5h174v3H3zM3 8h3v210H3z"/>
    <path fill="#8b7349" d="M174 8h3v210h-3zM6 215h168v3H6z"/>
    {/* Pinned TARA! travel sheet. */}
    <path fill="#6e5039" fillOpacity=".35" d="M16 22h51v84H16z"/>
    <path fill="#e6e7d4" d="M12 16h50v80H12z"/>
    <path fill="#e7cd45" d="M12 88h50v8H12zM18 24h7v7h-7zM45 28h4v4h-4z"/>
    <text x="37" y="49" textAnchor="middle" fontSize="11" fontWeight="bold" fontFamily="monospace" fill="#c4aa31">TARA!</text>
    <path fill="#b7c0b3" d="M20 58h34v2H20zM20 64h27v2H20zM20 71h33v2H20z"/>
    <path fill="#d5ba42" d="M26 78h22v3H26z"/>
    {/* Red rose on its brown wrapper, with a long stem. */}
    <path fill="#b69a65" d="m80 57 21-4 8 32-23 5z"/>
    <path stroke="#54724c" strokeWidth="2" d="m88 39 22 96 9 38"/>
    <path fill="#658354" d="M83 57h15v7H83zM96 70h17v8H96zM89 81h15v8H89z"/>
    <path fill="#8d3549" d="M78 21h8v-4h14v5h5v15h-7v8H84v-7h-6z"/>
    <path fill="#b34b57" d="M83 21h6v14h-6zM92 20h8v6h-8z"/>
    {/* Photo booth strips and small pinned portraits. */}
    {[{x:117,y:17,c:'#c08b9e'},{x:141,y:26,c:'#b3a3b8'}].map(({x,y,c})=><g key={x}><path fill={c} d={`M${x} ${y}h21v68h-21z`}/>{[0,1,2].map(i=><g key={i}><path fill="#39414e" d={`M${x+2} ${y+3+i*20}h17v17h-17z`}/><path fill="#d3b298" d={`M${x+7} ${y+7+i*20}h6v7h-6z`}/><path fill="#6b7180" d={`M${x+4} ${y+14+i*20}h13v5h-13z`}/></g>)}</g>)}
    {/* Yellow bird plush hangs over the upper-right corner. */}
    <path fill="#8f8c3b" d="M157 5h6v11h-6z"/><path fill="#d0c55d" d="M146 14h22v5h7v20h-6v7h-23v-5h-7V22h7z"/><path fill="#e6d77b" d="M146 18h17v6h-17z"/><path fill="#8e873d" d="M166 26h7v6h-7zM153 40h7v4h-7z"/>
    {/* Keepsakes, IDs, event tickets, and a small art print. */}
    <path fill="#28313b" d="M17 139h43v61H17z"/><path stroke="#a4ac9a" strokeWidth="1" d="M23 158h29m-26-5 7-6h8l7 6v18H26zM24 181h28"/>
    <path fill="#c8c99f" d="M31 178h43v29H31z"/><path fill="#4b596a" d="M35 187h10v11H35zM58 187h10v11H58z"/><path fill="#ddd2b2" d="M35 181h33v3H35z"/>
    <path fill="#263f6a" d="M87 117h43v29H87z"/><path fill="#dabd5e" d="M87 139h43v7H87z"/><path fill="#e3ddc9" d="M94 125h31v2H94z"/>
    <path fill="#d7d5c6" d="m94 131 24 3-7 39-24-3z"/><path fill="#8699a3" d="M98 143h9v12h-9z"/>
    <path fill="#e3dec9" d="M84 172h34v34H84z"/><path fill="#485c62" d="M89 179h24v14H89z"/><path fill="#a1a593" d="M89 198h22v2H89z"/>
    <path fill="#4e4049" d="M136 133h32v73h-32z"/><path fill="#bda16b" d="M141 145h18v23h-18z"/><path fill="#7c7560" d="M140 178h23v23h-23z"/>
    <path fill="#ded5b8" d="M144 161h15v4h-15z"/><path stroke="#252a35" strokeWidth="2" d="M154 152v38"/>
    {/* A white cable drapes down from the lower-left pin. */}
    <path stroke="#e6e5d6" strokeWidth="2" d="M21 201v-38l5-8h8l6 8v62"/><path fill="#e8e6db" d="M37 222h6v9h-6z"/><path fill="#7f8580" d="M38 231h4v5h-4z"/>
    <g fill="#334563"><path d="M35 17h3v3h-3zM125 17h3v3h-3zM105 120h3v3h-3z"/></g>
  </g>;
}
