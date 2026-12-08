import React from 'react';
import {Img,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
export function Sprite({name,start=0,speed=1,width=600,loop=false}) {
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),ms=(frame-start)*1000/fps*speed;
 if(ms<0)return null;
 const n=name==='guide'?12:4;
 const step=name==='guide'?110:180;
 const i=loop?Math.floor(ms/step)%n:Math.min(n-1,Math.floor(ms/step));
 return <Img src={staticFile('motion-v9/'+name+'/'+i+'.png')} style={{width,height:'auto',objectFit:'contain'}}/>;
}
