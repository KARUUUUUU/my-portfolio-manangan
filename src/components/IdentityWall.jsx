const skills = [
  {name:'JavaScript',color:'#e7c653',ink:'#252b39',kind:'js'},
  {name:'React',color:'#253d52',ink:'#85d9eb',kind:'react'},
  {name:'CSS',color:'#346ca0',ink:'#e6ecdc',kind:'css'},
  {name:'Figma',color:'#35333f',ink:'#dfb5cb',kind:'figma'},
  {name:'Selenium',color:'#538660',ink:'#edf1d8',kind:'qa'},
  {name:'Git',color:'#b86e58',ink:'#f4dfc0',kind:'git'},
  {name:'Claude Code',color:'#b96f53',ink:'#fff0d9',kind:'claude'},
];

function SkillMark({kind,ink}) {
  if(kind==='claude') return <g fill={ink}>
    <path d="M32 7h6v14h-6zM32 33h6v14h-6zM15 24h14v6H15zM41 24h14v6H41zM21 12h5v5h5v6h-6v-5h-4zM44 12h5v6h-5v5h-6v-6h6zM25 32h6v6h-5v5h-5v-6h4zM39 32h6v5h5v6h-6v-5h-5zM29 21h12v12H29z"/>
  </g>;
  if(kind==='react') return <g stroke={ink} strokeWidth="2" fill="none"><ellipse cx="35" cy="27" rx="25" ry="9"/><ellipse cx="35" cy="27" rx="25" ry="9" transform="rotate(60 35 27)"/><ellipse cx="35" cy="27" rx="25" ry="9" transform="rotate(120 35 27)"/><path fill={ink} d="M32 24h6v6h-6z"/></g>;
  if(kind==='css') return <g fill={ink}><path d="M17 8h37l-4 33-15 6-15-6z"/><path fill="#346ca0" d="M25 16h23v5H31l1 5h15l-2 12-10 4-9-4-1-6h6l1 3 4 1 4-2 1-3H26z"/></g>;
  if(kind==='figma') return <g><path fill="#e88672" d="M23 5h12v13H23z"/><path fill="#edb29c" d="M36 5h12v13H36z"/><path fill="#b496d8" d="M23 19h12v13H23z"/><path fill="#72bdcd" d="M36 19h12v13H36z"/><path fill="#8cbf9e" d="M23 33h12v13H23z"/></g>;
  if(kind==='git') return <g><path fill={ink} d="m35 4 24 24-24 24L11 28z"/><path stroke="#b86e58" strokeWidth="4" d="m25 16 19 19M33 24v17"/><path fill="#b86e58" d="M23 14h6v6h-6zM30 23h6v6h-6zM30 38h6v6h-6zM42 32h6v6h-6z"/></g>;
  if(kind==='qa') return <g fill={ink}><path d="M15 10h35v35H15z"/><path fill="#538660" d="M19 14h27v27H19z"/><path d="m23 26 6 6 20-21 5 5-25 25-11-10z"/></g>;
  return <text x="56" y="43" textAnchor="end" fill={ink} fontSize="30" fontFamily="monospace" fontWeight="bold">JS</text>;
}

export default function IdentityWall() {
  return <g filter="url(#pixel-wall-shadow)">
    <defs>
      <filter id="skill-mark-depth" x="-20%" y="-20%" width="150%" height="150%" colorInterpolationFilters="sRGB">
        <feOffset in="SourceAlpha" dx="2" dy="2"/>
        <feFlood floodColor="#171b2a" floodOpacity=".55"/>
        <feComposite in2="SourceAlpha" operator="in"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <path fill="#5d435c" d="M45 66h213v85H45z"/>
    <path fill="#d8b88f" d="M42 61h213v83H42z"/>
    <path fill="#f1d6aa" d="M48 67h201v71H48z"/>
    <text x="148" y="94" textAnchor="middle" fill="#4e3159" fontSize="23" fontWeight="bold" fontFamily="monospace">KARL ANDREI</text>
    <text x="148" y="122" textAnchor="middle" fill="#4e3159" fontSize="25" fontWeight="bold" fontFamily="monospace">MANANGAN</text>
    <text x="148" y="161" textAnchor="middle" fill="#332f3a" fontSize="12" fontWeight="bold" fontFamily="monospace">FRONT-END DEV / UI·UX</text>
    <text x="148" y="175" textAnchor="middle" fill="#4e3159" fontSize="9" fontWeight="bold" fontFamily="monospace">AI-ASSISTED WORKFLOW</text>
    {skills.map(({name,color,ink,kind},i)=><g key={kind} transform={`translate(${56+i%2*104} ${183+Math.floor(i/2)*78})`}>
      <path fill="#433747" fillOpacity=".35" d="M5 5h82v70H5z"/>
      <path fill="#594857" d="M0 0h83v72H0z"/>
      <path fill="#d0b296" d="M3 2h77v66H3z"/>
      <path fill="#f0d7b5" d="M3 2h77v3H6v63H3z"/>
      <path fill="#8a6e6e" d="M77 5h3v63H6v-3h71z"/>
      <path fill={color} d="M7 6h69v57H7z"/>
      <path fill="#17212e" fillOpacity=".26" d="M7 6h69v3H10v54H7z"/>
      <path fill="#fff1ce" fillOpacity=".23" d="M73 10h3v53H11v-2h62z"/>
      <path fill="#fff4d8" fillOpacity=".1" d="M11 10h61v15H11z"/>
      <g transform="translate(7 5) scale(.94)" filter="url(#skill-mark-depth)"><SkillMark kind={kind} ink={ink}/></g>
      <text x="41" y="63" textAnchor="middle" fontSize="8" fontFamily="monospace" fill={ink}>{name}</text>
    </g>)}
    <g transform="translate(218 435)"><path fill="#614760" d="M0 0h35v27H0z"/><path fill="#e0c399" d="M3 3h29v21H3z"/><path stroke="#6f5369" strokeWidth="2" d="m4 5 13 10L30 5"/></g>
  </g>;
}
