export const certificateFrames = [
  { x: 70, y: 76, width: 88, height: 61 },
  { x: 171, y: 49, width: 59, height: 88 },
];

export default function CertificateFrames() {
  return <g filter="url(#pixel-wall-shadow)">
    {certificateFrames.map(({x,y,width:w,height:h},i)=><g key={x} transform={`translate(${x} ${y})`}>
      <path fill="#4b3d43" d={`M0 0h${w}v${h}H0z`}/>
      <path fill="#b99a70" d={`M3 3h${w-6}v${h-6}H3z`}/>
      <path fill="#ead0a2" d={`M3 3h${w-6}v3H6v${h-9}H3z`}/>
      <path fill="#80634e" d={`M${w-6} 6h3v${h-9}H6v-3h${w-12}z`}/>
      <path fill="#eee5cc" d={`M9 9h${w-18}v${h-18}H9z`}/>
      <path fill="#d2c3a2" d={`M12 12h${w-24}v2H12zM12 ${h-15}h${w-24}v2H12z`}/>
      <path fill="#62566b" d={`M${w*.27} ${h*.29}h${w*.46}v3H${w*.27}z`}/>
      <path fill="#a49b85" d={`M${w*.22} ${h*.42}h${w*.56}v2H${w*.22}zM${w*.3} ${h*.51}h${w*.4}v2H${w*.3}z`}/>
      <path fill={i?'#668c85':'#b89554'} d={`M${w/2-5} ${h*.65}h10v8h-3v5l-2-2-2 2v-5h-3z`}/>
    </g>)}
  </g>;
}
