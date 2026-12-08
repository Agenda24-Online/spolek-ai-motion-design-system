import React,{useId} from 'react';
import {flatItems,FlatAsset} from './flat-assets.jsx';
import {motion} from './motion.js';
export const brand={orange:'#F15A00',ink:'#15171D',paper:'#FFFDF9',soft:'#FFF1E7',line:'#F1DED2',muted:'#686C74'};
const icons={ai:'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z',file:'M5 2H15L20 7V22H5ZM15 2V7H20M8 12H17M8 16H17',cloud:'M6 18H19A4 4 0 0 0 19 10A7 7 0 0 0 6 9A5 5 0 0 0 6 18',code:'M8 5L2 12L8 19M16 5L22 12L16 19M14 3L10 21',check:'M3 12L9 18L21 6',search:'M16 16L22 22M18 10A8 8 0 1 1 2 10A8 8 0 0 1 18 10',lock:'M6 10V7A6 6 0 0 1 18 7V10M4 10H20V22H4Z',image:'M2 3H22V21H2ZM2 18L9 10L14 15L18 11L22 16M16 7H17',chart:'M3 3V21H22M7 17V12M13 17V7M19 17V4',calendar:'M3 5H21V22H3ZM3 10H21M8 2V7M16 2V7',download:'M12 2V16M6 10L12 16L18 10M3 17V22H21V17',link:'M10 8L14 4Q18 0 22 5Q24 8 20 12L16 16M14 16L10 20Q6 24 2 19Q0 16 4 12L8 8M8 16L16 8',mail:'M2 4H22V20H2ZM2 4L12 13L22 4',video:'M2 4H16V20H2ZM16 9L22 5V19L16 15',gear:'M12 2V6M12 18V22M2 12H6M18 12H22M5 5L8 8M16 16L19 19M5 19L8 16M16 8L19 5M18 12A6 6 0 1 1 6 12A6 6 0 0 1 18 12',user:'M17 7A5 5 0 1 1 7 7A5 5 0 0 1 17 7M3 22V19Q3 13 12 13Q21 13 21 19V22'};
export const items=[
 ...flatItems,
 ...['straight','curve','dashed','double','elbow','vertical'].map(x=>({id:'arrow-'+x,category:'Šipky',name:({straight:'Rovná',curve:'Zakřivená',dashed:'Přerušovaná',double:'Obousměrná',elbow:'Lomená',vertical:'Svislá'})[x]})),
 ...['label','badge','step','warning','success','callout'].map(x=>({id:x,category:'Štítky',name:x})),
 ...Object.keys(icons).map(x=>({id:'icon-'+x,category:'Ikony',name:x})),
 ...['cursor','click','focus','spotlight','browser','prompt'].map(x=>({id:x,category:'Výukové prvky',name:x})),
 ...['title','subtitle','counter','progress','bars','timeline','node','flow'].map(x=>({id:x,category:'Infografika',name:x}))
];
export function Element({id='label',frame=30,start=0,duration=30,effect='slide',color=brand.orange,text='AI v praxi',value=75,x=0,y=0,size=1,assetBase}){
 const m=motion(frame,start,duration,effect),p=m.p; const clipId=useId().replace(/[^a-zA-Z0-9_-]/g,'');
 let content;
 const label=(s=text,yy=57,fs=22)=> <text x="160" y={yy} textAnchor="middle" fill={brand.ink} fontSize={fs} fontWeight="700">{effect==='typewriter'?s.slice(0,Math.round(s.length*p)):s}</text>;
 if(flatItems.some(i=>i.id===id)) content=<FlatAsset {...{id,frame,start,duration,assetBase}}/>;
 else if(id.startsWith('icon-')) content=<g transform="translate(126 14) scale(3)" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={icons[id.slice(5)]} pathLength="1" strokeDasharray={effect==='draw'?p+' 1':undefined}/></g>;
 else if(id.startsWith('arrow-')){
 const type=id.slice(6),d={straight:'M35 50H280',curve:'M35 80Q150 -30 280 50',dashed:'M35 50H280',double:'M35 50H280',elbow:'M35 20H150V75H280',vertical:'M160 10V90'}[type];
 content=<g fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><path d={d} pathLength="1" strokeDasharray={effect==='draw'?p+' 1':type==='dashed'?'0.06 0.04':undefined}/>{p>.85&&<path d={type==='vertical'?'M148 78L160 90L172 78':type==='elbow'?'M265 63L280 75L265 87':type==='curve'?'M273.52 31.92L280 50L260.94 52.36':'M265 38L280 50L265 62'}/>}{type==='double'&&<path d="M50 38L35 50L50 62"/>}</g>;
 } else if(['cursor','click'].includes(id)) content=<g transform="translate(140 18)"><circle cx="0" cy="0" r={id==='click'?8+30*p:0} fill="none" stroke={color} opacity={1-p} strokeWidth="3"/><path d="M0 0L0 52L14 39L27 61L37 55L24 34L42 31Z" fill={brand.ink} stroke="white" strokeWidth="2"/></g>;
 else if(['focus','spotlight','browser','prompt'].includes(id)) content=<g><rect x="25" y="8" width="270" height="84" rx="12" fill="white" stroke={brand.line}/><path d="M25 28H295" stroke={brand.line}/><circle cx="39" cy="18" r="3" fill={color}/><rect x="40" y="39" width="150" height="8" rx="4" fill={brand.line}/><rect x="40" y="58" width="100" height="20" rx="5" fill={brand.soft}/>{id==='focus'||id==='spotlight'?<><path d="M25 28H295V92H25Z M35 53V83H145V53Z" fill={brand.ink} opacity={id==='spotlight'?.6*p:0} fillRule="evenodd"/><rect x="35" y="53" width="110" height="30" rx="6" fill="none" stroke={color} strokeWidth="3"/></>:label(id==='prompt'?text:'Aplikace',75,14)}</g>;
 else if(id==='progress'||id==='counter') content=<g>{label(Math.round(value*p)+' %',40,30)}<rect x="35" y="60" width="250" height="12" rx="6" fill={brand.line}/><rect x="35" y="60" width={250*p*value/100} height="12" rx="6" fill={color}/></g>;
 else if(id==='bars') content=<g>{[.35,.65,.95,.55].map((v,i)=><rect key={i} x={65+i*52} y={90-75*v*p} height={75*v*p} width="34" rx="4" fill={color} opacity={.5+i*.15}/>)}</g>;
 else if(id==='timeline'||id==='flow') content=<g><path d="M50 50H270" stroke={brand.line} strokeWidth="4"/>{[50,160,270].map((xx,i)=><g key={xx}><circle cx={xx} cy="50" r="17" fill={p>i/3?color:brand.line}/><text x={xx} y="55" textAnchor="middle" fill="white" fontSize="14">{i+1}</text></g>)}{id==='flow'&&<circle cx={50+220*p} cy="50" r="6" fill={brand.ink}/>}</g>;
 else if(id==='title'||id==='subtitle') content=label(text,60,id==='title'?32:20);
 else content=<g><rect x="25" y="22" width="270" height="56" rx={id==='badge'?28:12} fill={id==='warning'?'#FFF1E7':id==='success'?'#E8F4E9':brand.soft} stroke={color} strokeWidth={id==='callout'?2:0}/>{label(id==='step'?'01  '+text:id==='warning'?'!  '+text:id==='success'?'✓  '+text:text,57,20)}</g>;
 return <g transform={'translate('+x+' '+y+') scale('+size+')'}><defs><clipPath id={clipId}><rect width={320*p} height="120" y="-10"/></clipPath></defs><g opacity={m.opacity} transform={m.transform} clipPath={effect==='wipe'?'url(#'+clipId+')':undefined}>{content}</g></g>;
}
