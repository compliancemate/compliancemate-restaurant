import responsiveImages from '../data/responsiveImages';
import React,{useEffect,useRef,useState} from 'react';
import { RotateCcw, RotateCw, Pause, Play, Minus, Plus, Layers3, Utensils, ChefHat, LayoutGrid, MoveHorizontal, ArrowUpRight } from 'lucide-react';
import {Link} from 'react-router-dom';
const modes=[{id:'overview',label:'Overview',icon:Layers3,title:'A complete hospitality concept',detail:'See how guest experience, culinary operations and spatial planning come together.',path:'/services'}, {id:'dining',label:'Dining',icon:Utensils,title:'Designed around the guest',detail:'Seating, flow, atmosphere and a menu that fits your restaurant concept.',path:'/services/location-strategy'}, {id:'kitchen',label:'Kitchen',icon:ChefHat,title:'Built for everyday operations',detail:'Commercial equipment, preparation areas and a practical kitchen workflow.',path:'/services/kitchen-setup'}, {id:'plan',label:'Floor plan',icon:LayoutGrid,title:'Plan before you invest',detail:'Coordinate space, equipment and capital requirements from the outset.',path:'/services/financial-planning'}];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export default function RestaurantStudio(){
 const canvas=useRef(null),stage=useRef(null),control=useRef(null),drag=useRef(null),selected=useRef('overview');
 const [mode,setMode]=useState('overview'),[playing,setPlaying]=useState(false),[live,setLive]=useState(false),[status,setStatus]=useState('loading'),[reducedMotion,setReducedMotion]=useState(false);
 const active=modes.find(m=>m.id===mode);
 useEffect(()=>{
  let disposed=false,renderer,raf=0,observer,resize,visible=true,dirty=true,last=0,clock=0;
  const el=canvas.current;const mq=window.matchMedia('(prefers-reduced-motion: reduce)');let reduced=mq.matches,auto=!reduced,gesture=false;setReducedMotion(reduced);
  let current,goal,base,views;
  const invalidate=()=>{dirty=true;if(!raf&&visible&&!document.hidden&&!disposed)raf=requestAnimationFrame(tick);};
  const copy=v=>({...v,target:[...v.target]});
  const tick=t=>{raf=0;if(disposed||!renderer||!visible||document.hidden)return;const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;let moving=false;
   if(auto&&!reduced&&!gesture){clock+=dt;goal.angle=base.angle+Math.sin(clock*.39)*.25;moving=true;}
   const a=reduced?1:1-Math.exp(-dt*9);for(const k of ['angle','pitch','span']){const d=goal[k]-current[k];if(Math.abs(d)>.0004){current[k]+=d*a;moving=true;}else current[k]=goal[k];}
   for(let i=0;i<3;i++){const d=goal.target[i]-current.target[i];if(Math.abs(d)>.0004){current.target[i]+=d*a;moving=true;}else current.target[i]=goal.target[i];}
   if(dirty||moving){renderer.draw(current);dirty=false;} if(moving)raf=requestAnimationFrame(tick);
  };
  const pause=()=>{auto=false;gesture=false;setPlaying(false);};
  const resetView=id=>{base=copy(views[id]);goal=copy(base);clock=0;invalidate();};
  const contextLost=e=>{e.preventDefault();if(raf)cancelAnimationFrame(raf);raf=0;renderer=null;control.current=null;setLive(false);setPlaying(false);setStatus('fallback');};
  const visibility=()=>{last=0;if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}else invalidate();};
  const motionChange=e=>{reduced=e.matches;setReducedMotion(reduced);if(reduced)pause();invalidate();};
  document.addEventListener('visibilitychange',visibility);mq.addEventListener?.('change',motionChange);el.addEventListener('webglcontextlost',contextLost);
  import('../three/restaurantScene.js').then(({createRestaurantRenderer,VIEWS})=>{if(disposed)return;views=VIEWS;renderer=createRestaurantRenderer(el);current=copy(views[selected.current]);goal=copy(current);base=copy(current);renderer.draw(current);
   control.current={select(id){pause();resetView(id);},rotate(delta){pause();goal.angle=clamp(goal.angle+delta,-.35,1.45);invalidate();},zoom(delta){pause();goal.span=clamp(goal.span+delta,5.8,18);invalidate();},drag(dx,dy){pause();gesture=true;goal.angle=clamp(goal.angle-dx*.008,-.35,1.45);goal.pitch=clamp(goal.pitch+dy*.005,.24,1.49);invalidate();},end(){gesture=false;},toggle(){if(auto){pause();}else{reduced=mq.matches;if(reduced)return;auto=true;base=copy(goal);clock=0;setPlaying(true);invalidate();}},reset(id){pause();resetView(id);}};
   if('IntersectionObserver'in window){observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=0;if(!visible){if(raf)cancelAnimationFrame(raf);raf=0;}else invalidate();},{threshold:0});observer.observe(stage.current);}
   if('ResizeObserver'in window){resize=new ResizeObserver(invalidate);resize.observe(el);}else window.addEventListener('resize',invalidate);
   setLive(true);setPlaying(auto);setStatus('ready');invalidate();
  }).catch(()=>{if(!disposed){setLive(false);setStatus('fallback');}});
  return()=>{disposed=true;control.current=null;if(raf)cancelAnimationFrame(raf);observer?.disconnect();resize?.disconnect();window.removeEventListener('resize',invalidate);document.removeEventListener('visibilitychange',visibility);mq.removeEventListener?.('change',motionChange);el.removeEventListener('webglcontextlost',contextLost);renderer?.dispose();};
 },[]);
 const select=id=>{selected.current=id;setMode(id);control.current?.select(id);};
 const key=e=>{const fn={'ArrowLeft':()=>control.current?.rotate(-.22),'ArrowRight':()=>control.current?.rotate(.22),'+':()=>control.current?.zoom(-1),'-':()=>control.current?.zoom(1),'Home':()=>control.current?.reset(mode)}[e.key];if(fn){e.preventDefault();fn();}};
 const start=e=>{if(!live||e.button!==0)return;drag.current={x:e.clientX,y:e.clientY,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId);};
 const move=e=>{const p=drag.current;if(!p||p.id!==e.pointerId)return;control.current?.drag(e.clientX-p.x,e.clientY-p.y);drag.current={x:e.clientX,y:e.clientY,id:e.pointerId};};
 const end=()=>{drag.current=null;control.current?.end();};
 return <div className="studio-shell" aria-label="Interactive restaurant concept studio">
  <div className="studio-top"><span className="studio-label"><span className="studio-dot"/> CONCEPT STUDIO</span><span className="studio-edition">01 / HOSPITALITY</span></div>
  <div className="studio-stage" ref={stage}>
    <div className="studio-grid" aria-hidden="true"/>
    <img srcSet={responsiveImages[`/images/studio-${mode}.webp`]} sizes="(max-width: 639px) 100vw, 60vw" width="1200" height="900" src={`/images/studio-${mode}.webp`} alt="Illustrative three-dimensional restaurant concept" className={`studio-poster ${live?'studio-poster-hidden':''}`} loading="lazy" decoding="async"/>
    <canvas ref={canvas} className={`studio-canvas ${live?'studio-canvas-ready':''}`} tabIndex={live?0:-1} aria-label="3D restaurant model. Drag to orbit, arrow keys to rotate, plus and minus to zoom." onKeyDown={key} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}/>
    <span className="studio-corner studio-corner-tl"/><span className="studio-corner studio-corner-br"/>
    <div className="studio-stage-footer"><span className="studio-hint"><MoveHorizontal size={15}/>{live?'Drag to explore':'Illustrative concept views'}</span><span className="studio-mode">{status==='loading'?'Loading 3D':live?'LIVE 3D':'STATIC VIEW'}</span></div>
  </div>
  <div className="studio-tools"><div className="studio-tabs" role="group" aria-label="Choose model view">{modes.map(({id,label,icon:Icon})=><button type="button" key={id} aria-pressed={mode===id} className={mode===id?'is-selected':''} onClick={()=>select(id)}><Icon size={16} strokeWidth={1.7}/><span>{label}</span></button>)}</div>
   {live&&<div className="studio-orbit" role="group" aria-label="3D camera controls"><button type="button" title="Rotate left" aria-label="Rotate left" onClick={()=>control.current?.rotate(-.24)}><RotateCcw size={16}/></button><button type="button" title="Rotate right" aria-label="Rotate right" onClick={()=>control.current?.rotate(.24)}><RotateCw size={16}/></button><button type="button" title="Zoom out" aria-label="Zoom out" onClick={()=>control.current?.zoom(1)}><Minus size={16}/></button><button type="button" title="Zoom in" aria-label="Zoom in" onClick={()=>control.current?.zoom(-1)}><Plus size={16}/></button>{!reducedMotion&&<button type="button" title={playing?'Pause motion':'Play motion'} aria-label={playing?'Pause motion':'Play motion'} onClick={()=>control.current?.toggle()}>{playing?<Pause size={16}/>:<Play size={16}/>}</button>}<button type="button" title="Reset camera" aria-label="Reset camera" onClick={()=>control.current?.reset(mode)}> <span className="studio-reset">↺</span></button></div>}
  </div>
  <div className="studio-info" aria-live="polite"><div><h2>{active.title}</h2><p>{active.detail}</p></div><Link to={active.path} aria-label={`Explore ${active.label} consultancy services`} className="studio-info-link"><ArrowUpRight size={20}/></Link></div>
  <p className="studio-disclaimer">Original concept model · Illustrative design, not a completed client project.</p>
 </div>;
}
