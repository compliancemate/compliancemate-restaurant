import React,{useState,useEffect} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight,ArrowRight,ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react';
import Photo from './Photo';
const slides=[
 {image:'/images/hero.jpeg',kicker:'From concept to opening day',title:'Your restaurant.',highlight:'Beautifully planned.',description:'End-to-end restaurant and café consultancy for entrepreneurs who want to build memorable spaces and commercially sound businesses.'},
 {image:'/images/location.jpeg',kicker:'Strategy · Location · Feasibility',title:'The right place.',highlight:'The right concept.',description:'Evaluate locations, understand your customers and shape a restaurant concept aligned with your investment.'},
 {image:'/images/menu.jpeg',kicker:'Menu · Recipes · Food costing',title:'A menu worth',highlight:'coming back for.',description:'Develop signature dishes, consistent recipes and a practical food costing strategy.'},
 {image:'/images/kitchen.jpeg',kicker:'Chefs · Kitchens · Operations',title:'Designed to work.',highlight:'Built to deliver.',description:'Plan your commercial kitchen, equipment and culinary team for dependable day-to-day operations.'},
 {image:'/images/finance.jpeg',kicker:'Capital · Working capital · Planning',title:'Invest with',highlight:'greater clarity.',description:'Understand setup costs, operating expenses and financial feasibility before you commit.'}
];
export default function Hero(){
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false),[hover,setHover]=useState(false),[focus,setFocus]=useState(false);
 useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)setPaused(true)},[]);
 useEffect(()=>{if(paused||hover||focus)return;const timer=setInterval(()=>setActive(i=>(i+1)%slides.length),7000);return()=>clearInterval(timer)},[paused,hover,focus]);
 const slide=slides[active]; const go=delta=>setActive(i=>(i+delta+slides.length)%slides.length);
 return <section className='bg-background' aria-label='Restaurant setup consultancy' onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocus={()=>setFocus(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false)}}>
  <div className='container-wide grid lg:grid-cols-[.88fr_1.12fr] gap-8 lg:gap-12 items-center py-10 lg:py-14'>
   <div className='py-5 lg:py-12'>
    <div key={active} className='animate-hero-content'>
     <p className='eyebrow mb-6'>{slide.kicker}</p><h1 className='display-title'>{slide.title}<span className='block text-secondary italic mt-2'>{slide.highlight}</span></h1>
     <p className='mt-6 max-w-lg text-body text-base leading-[1.75]'>{slide.description}</p>
    </div>
    <div className='flex flex-wrap gap-3 mt-8'><Link className='btn-primary' to='/contact'>Plan my restaurant <ArrowUpRight size={18}/></Link><Link className='btn-outline' to='/services'>Explore services <ArrowRight size={17}/></Link></div>
    <div className='mt-9 pt-5 border-t border-border flex items-center justify-between gap-4 max-w-lg'><div className='flex items-center gap-2' aria-label='Choose slide'>{slides.map((s,i)=><button key={s.kicker} aria-label={`Slide ${i+1}: ${s.kicker}`} aria-pressed={i===active} onClick={()=>setActive(i)} className={`h-3.5 rounded-full transition-all duration-300 border border-secondary ${i===active?'w-8 bg-secondary':'w-3.5 bg-transparent'}`}/>)}</div><div className='flex gap-2 items-center'><button onClick={()=>go(-1)} aria-label='Previous slide' className='p-2 text-primary hover:text-secondary'><ChevronLeft size={20}/></button><button onClick={()=>setPaused(v=>!v)} aria-label={paused?'Play slideshow':'Pause slideshow'} className='p-2 text-primary hover:text-secondary'>{paused?<Play size={16}/>:<Pause size={16}/>}</button><button onClick={()=>go(1)} aria-label='Next slide' className='p-2 text-primary hover:text-secondary'><ChevronRight size={20}/></button></div></div>
   </div>
   <div className='relative min-h-[340px] h-[46vh] sm:h-[480px] lg:h-[550px] rounded-2xl overflow-hidden bg-primary'>
    {slides.map((s,i)=>(i===active||i===(active+1)%slides.length||i===(active+slides.length-1)%slides.length)&&<Photo key={s.image} src={s.image} alt={i===active?s.kicker:''} aria-hidden={i!==active} eager={i===0} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${i===active?'opacity-100':'opacity-0'}`}/>)}
    <div className='absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 pointer-events-none'><div className='bg-surface/95 rounded-lg px-5 py-4 max-w-[240px]'><span className='block text-xs font-bold tracking-widest uppercase text-secondary'>The complete journey</span><span className='block text-primary font-heading text-xl mt-1'>Concept to launch.</span></div><span className='bg-primary text-white text-xs tracking-widest px-3 py-2 rounded-md'>{String(active+1).padStart(2,'0')} / 05</span></div>
   </div>
  </div>
 </section>
}
