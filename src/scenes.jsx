import React from 'react';
import {AbsoluteFill,Sequence,useCurrentFrame,useVideoConfig,Img,Audio,staticFile} from 'remotion';
import {Element,brand} from './components.jsx';
export const demo={audio:'',scenes:[{seconds:5,title:'Nové schopnosti pro AI',subtitle:'AI v praxi / 01',elements:[{id:'icon-ai',start:0,effect:'scale'},{id:'badge',text:'Bez programování',start:20}]},{seconds:7,title:'Najděte hotový Skill',subtitle:'Vyhledání → ověření → stažení',elements:[{id:'icon-search',effect:'scale'},{id:'arrow-straight',effect:'draw',start:15},{id:'icon-download',start:35}]},{seconds:7,title:'Přidejte novou funkci',subtitle:'Pouze do kompatibilní aplikace',elements:[{id:'browser',start:0},{id:'click',start:25},{id:'success',text:'Funkce připravena',start:45}]},{seconds:5,title:'Učte se AI v praxi',subtitle:'AI Akademie • Spolek.ai',elements:[{id:'icon-check',effect:'scale'},{id:'label',text:'spolek.ai',start:20}]}]};
export function Scene({scene,assetBase}){
 const frame=useCurrentFrame(),{width,height}=useVideoConfig(),portrait=height>width;
 const W=portrait?720:1280,H=portrait?1280:720;
 const list=scene.elements||[]; const asset=(name)=>assetBase?assetBase+name:staticFile(name);
 return <AbsoluteFill style={{backgroundColor:brand.paper,fontFamily:'Inter, Arial, sans-serif',color:brand.ink}}>
 <svg width="100%" height="100%" viewBox={'0 0 '+W+' '+H}><rect width={W} height={H} fill={brand.paper}/><rect x="65" y={portrait?150:50} width="52" height="7" rx="3" fill={brand.orange}/><text x="65" y={portrait?195:87} fontSize="22" fontWeight="700" fill={brand.orange}>AI V PRAXI</text><foreignObject x="65" y={portrait?230:120} width={W-130} height={portrait?230:140}><div style={{fontSize:portrait?59:64,fontWeight:800,lineHeight:1.06,letterSpacing:'-0.04em'}}>{scene.title}</div></foreignObject>
 {scene.screenshot?<foreignObject x="65" y={portrait?450:250} width={W-130} height={portrait?520:370}><div style={{height:'100%',background:'white',border:'2px solid '+brand.line,borderRadius:20,overflow:'hidden'}}><Img src={asset(scene.screenshot)} style={{width:'100%',height:'100%',objectFit:'contain'}}/></div></foreignObject>: list.map((e,i)=>{const s=portrait?1.75:Math.min(1.2,3.5/list.length);return <Element key={i} {...e} assetBase={assetBase||asset('')} frame={frame} x={portrait?(W-320*s)/2:65+i*(W-130)/list.length} y={portrait?440+i*185:310} size={s}/>})}
 <text x="65" y={H-(portrait?185:65)} fontSize={portrait?24:26} fill={brand.muted}>{scene.subtitle}</text></svg>
 <Img src={asset('logo.svg')} style={{position:'absolute',width:portrait?'22%':'13%',right:'6%',top:portrait?'8%':'7%'}}/>
 </AbsoluteFill>
}
export function Lesson({scenes=demo.scenes,audio='',assetBase=''}){const {fps}=useVideoConfig();let offset=0;return <AbsoluteFill>{scenes.map((scene,i)=>{const n=Math.round(scene.seconds*fps),from=offset;offset+=n;return <Sequence key={i} from={from} durationInFrames={n}><Scene scene={scene} assetBase={assetBase}/></Sequence>})}{audio&&<Audio src={assetBase?assetBase+audio:staticFile(audio)}/>}</AbsoluteFill>}
export const duration=({scenes})=>scenes.reduce((n,s)=>n+Math.round(s.seconds*30),0);
