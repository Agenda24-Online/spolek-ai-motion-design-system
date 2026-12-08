export const clamp=(x)=>Math.min(1,Math.max(0,x));
export const ease=x=>1-Math.pow(1-clamp(x),3);
export function motion(frame,start=0,duration=30,kind='fade'){
 const p=ease((frame-start)/Math.max(1,duration)), t=Math.max(0,frame-start);
 const states={fade:[p,0,0,1],slide:[p,0,35*(1-p),1],scale:[p,0,0,.65+.35*p],draw:[1,0,0,1],pulse:[p,0,0,1+.05*Math.sin(t/5)*p],click:[p,0,0,1-.12*Math.sin(p*Math.PI)],zoom:[p,0,0,1+.2*p],typewriter:[1,0,0,1],counter:[1,0,0,1],flow:[p,0,0,1],spotlight:[p,0,0,1],morph:[p,0,0,.8+.2*p],wipe:[p,0,0,1],bounce:[p,0,-Math.sin(p*Math.PI)*22,1],rotate:[p,0,0,1]};
 const [opacity,x,y,scale]=states[kind]||states.fade;
 return {p,opacity:frame<start?0:opacity,transform:'translate('+x+' '+y+') scale('+scale+')'+(kind==='rotate'?' rotate('+((1-p)*-25)+')':'')};
}
export const effects=['fade','slide','scale','draw','pulse','click','zoom','typewriter','counter','flow','spotlight','morph','wipe','bounce','rotate'];
