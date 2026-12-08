import React from 'react';
import {AbsoluteFill,Img,useCurrentFrame,useVideoConfig,interpolate} from 'remotion';
const path=(base,name)=>base.replace(/\/$/,'')+'/'+name+'.webp';
export const manifest=[
 {id:'robot',title:'Sestavení robota',duration:2},
 {id:'retez',title:'Prasknutí řetězu',duration:2},
 {id:'kniha',title:'Otevření knihy',duration:2.5},
 {id:'razitko',title:'Úder razítka',duration:3},
];
export function MotionComponent({id,base='assets',speed=1,start=0,size=600}){
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),t=Math.max(0,(frame-start)/fps*speed);
 const e=(a,b)=>{let x=interpolate(t,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});return x*x*(3-2*x)};
 const layer=(name,style={})=><Img key={name} src={path(base,name)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'contain',...style}}/>;
 let children;
 if(id==='razitko')children=[layer('paper-layer'),layer('stamp-layer',{transform:'translateY('+30*e(.15,.63)*(1-e(.78,1.38))+'%)'})];
 else if(id==='kniha')children=[layer('kniha-otevrena'),layer('kniha-zavrena',{transform:'scaleX('+Math.max(0,1-e(.2,1.7))+')',opacity:1-e(1.6,1.7)})];
 else if(id==='robot')children=[...Array.from({length:7},(_,i)=>layer('robot-part-'+i,{transform:'translate('+([0,0,9,-9,0,8,-8][i]*e(.1+i*.04,1.2))+'%, '+([7,0,0,0,-3,-9,-9][i]*e(.1+i*.04,1.2))+'%)'}))];
 else if(id==='retez')children=[layer('retez',{opacity:1-e(.65,.72)}),layer('chain-left',{opacity:e(.65,.72),transform:'translateX('+(-15*e(.72,1.6))+'%)'}),layer('chain-right',{opacity:e(.65,.72),transform:'translateX('+(15*e(.72,1.6))+'%)'})];
 else throw Error('Neznámá komponenta: '+id);
 return <div style={{position:'relative',width:size,height:size,background:'transparent'}}>{children}</div>
}
