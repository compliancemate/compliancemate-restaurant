import responsiveImages from '../data/responsiveImages';
import imageDimensions from '../data/imageDimensions';
import React, {useEffect, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowDown,ArrowRight,ArrowUpRight,MoveRight} from 'lucide-react';
import services from '../data/services';

const clamp = (n) => Math.min(1, Math.max(0,n));
// Native scroll, one animation-frame update per event, no wheel interception.
function useScrollFrame(callback, desktopOnly=false) {
  const latest = useRef(callback);
  useEffect(()=>{latest.current=callback;},[callback]);
  useEffect(()=>{
    let raf=0;
    const frame=()=>{raf=0;latest.current();};
    const request=()=>{if(!raf)raf=requestAnimationFrame(frame);};
    const onScroll=()=>{if(!desktopOnly||canPin())request();};
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',request,{passive:true});
    const mq=window.matchMedia(PIN_QUERY);
    mq.addEventListener?.('change',request);
    const resize=typeof ResizeObserver!=='undefined'?new ResizeObserver(request):null;
    resize?.observe(document.documentElement);
    request();
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',request);mq.removeEventListener?.('change',request);resize?.disconnect();};
  },[desktopOnly]);
}
// Keep this query in sync with the pinned-scene media query in index.css.
const PIN_QUERY='(min-width: 1024px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)';
const canPin=()=>window.matchMedia(PIN_QUERY).matches;
function pinProgress(section,pin){
  if(!section||!pin)return 0;
  const top=parseFloat(getComputedStyle(pin).top)||0;
  return clamp((top-section.getBoundingClientRect().top)/Math.max(1,section.offsetHeight-pin.offsetHeight));
}
export function ScrollProgress(){
  const bar=useRef(null);
  useScrollFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.current?.style.setProperty('--page-progress',String(clamp(scrollY/Math.max(max,1))));});
  return <div className="cine-progress" ref={bar} aria-hidden="true"><span/></div>;
}
export function CinematicHero(){
  const ref=useRef(null);
  useScrollFrame(()=>{const el=ref.current;if(!el)return;const p=canPin()?clamp(-el.getBoundingClientRect().top/el.offsetHeight):0;el.style.setProperty('--hero-scroll',p.toFixed(3));},true);
  return <section ref={ref} className="cine-hero" aria-label="Restaurant and café setup consultancy">
    <picture>
      <source media="(max-width: 639px)" srcSet="/images/cinema-hero-mobile-v2.webp" width="540" height="424" />
      <img src="/images/cinema-hero-desktop-v2.webp" className="cine-hero-image" alt="Illustrative luxury restaurant interior with green seating and warm brass lighting" fetchPriority="high" width="1254" height="424" />
    </picture>
    <div className="cine-hero-shade" aria-hidden="true"/>
    <div className="container-wide cine-hero-content">
      <div className="cine-kicker cine-in"><span/> RESTAURANT & CAFÉ CONSULTANCY / INDIA</div>
      <h1 className="cine-display"><span className="cine-mask"><span>Exceptional spaces. </span></span><span className="cine-mask cine-mask-second"><em>Extraordinary </em></span><span className="cine-mask cine-mask-third"><em>possibilities.</em></span></h1>
      <p className="cine-hero-summary cine-in">From your first idea to opening day. We bring strategy, design, culinary expertise and operational planning together to build a restaurant around your vision.</p>
      <div className="cine-hero-actions cine-in"><Link to="/contact" className="cine-button cine-button-gold">Plan your restaurant <ArrowUpRight size={19}/></Link><a href="#the-journey" className="cine-button cine-button-glass">Discover the journey <ArrowDown size={17}/></a></div>
    </div>
    <div className="container-wide cine-hero-bottom"><span>01 / THE ART OF HOSPITALITY</span><a href="#the-journey" aria-label="Scroll to the restaurant development journey"><span className="cine-scroll-line"/> SCROLL TO EXPLORE <ArrowDown size={15}/></a><span>CONCEPT VISUAL</span></div>
  </section>;
}
const chapters=[
  {tag:'01 / THE BLUEPRINT',title:'Every idea needs a foundation.',body:'Define the concept, assess the location, understand your audience and plan the space before you commit capital.',img:'/images/studio-plan.webp',alt:'Overhead architectural restaurant concept plan',type:'model'},
  {tag:'02 / THE CONCEPT',title:'Give the vision a shape.',body:'Coordinate layouts, seating, customer flow, design direction and practical kitchen requirements. Visualize the concept before execution.',img:'/images/studio-overview.webp',alt:'Original three-dimensional restaurant concept model',type:'model'},
  {tag:'03 / THE EXECUTION',title:'Built around the way you work.',body:'Bring menus, recipe costing, equipment, chef recruitment, staff training, compliance and investment planning together.',img:'/images/cinema-kitchen.webp',alt:'Illustrative commercial kitchen planning consultation',type:'photo'},
  {tag:'04 / THE OPENING',title:'Ready for the first guest.',body:'Coordinate menu trials, operational readiness and soft-launch preparations to take your restaurant from concept to opening day.',img:'/images/cinema-dining.webp',alt:'Illustrative premium dining concept',type:'photo'}
];
export function RestaurantJourney(){
 const outer=useRef(null),pin=useRef(null),[active,setActive]=useState(0);
 useScrollFrame(()=>{if(!outer.current)return;const p=canPin()?pinProgress(outer.current,pin.current):0;outer.current.style.setProperty('--chapter-progress',p.toFixed(4));const next=Math.min(chapters.length-1,Math.floor(p*chapters.length));setActive(old=>old===next?old:next);},true);
 return <section id="the-journey" className="cine-story" ref={outer} aria-labelledby="journey-heading">
  <div className="cine-story-pin" ref={pin}>
    <div className="container-wide cine-story-inner">
      <header className="cine-section-top"><p className="eyebrow">01 / From concept to opening</p><span>THE RESTAURANT JOURNEY</span></header>
      <h2 id="journey-heading" className="cine-story-heading">An idea. A plan. <em>A place people remember.</em></h2>
      <div className="cine-chapter-layout">
        <div className="cine-chapter-art" aria-hidden="true">{chapters.map((chapter,i)=><div key={chapter.tag} className={`cine-chapter-image ${chapter.type} ${i===active?'is-active':''}`}><img srcSet={responsiveImages[chapter.img]} sizes="(max-width: 639px) 100vw, 50vw" width={imageDimensions[chapter.img]?.[0]} height={imageDimensions[chapter.img]?.[1]} src={chapter.img} alt="" loading="lazy" decoding="async"/></div>)}<span className="cine-frame-corner"/><span className="cine-image-note">ILLUSTRATIVE CONCEPT / {String(active+1).padStart(2,'0')}</span></div>
        <div className="cine-chapter-copy">{chapters.map((chapter,i)=><article key={chapter.tag} className={`cine-chapter ${i===active?'is-active':''}`}><div className="cine-chapter-mobile-art"><img srcSet={responsiveImages[chapter.img]} sizes="(max-width: 639px) 100vw, 50vw" width={imageDimensions[chapter.img]?.[0]} height={imageDimensions[chapter.img]?.[1]} src={chapter.img} alt={chapter.alt} loading="lazy" decoding="async"/></div><p className="cine-index">{chapter.tag}</p><h3>{chapter.title}</h3><p>{chapter.body}</p></article>)}</div>
      </div>
      <div className="cine-chapter-bottom"><span>{String(active+1).padStart(2,'0')} — 04</span><div className="cine-chapter-meter"><span/></div><span>SCROLL TO PROGRESS <ArrowDown size={14}/></span></div>
    </div>
  </div>
 </section>;
}
const serviceImages=['/images/cinema-dining.webp','/images/menu.jpeg','/images/cinema-planning.webp','/images/cinema-kitchen.webp','/images/cinema-team.webp','/images/cinema-interior.webp'];
export function ServiceJourney(){
 const outer=useRef(null),pin=useRef(null),viewport=useRef(null),track=useRef(null),[active,setActive]=useState(0);
 useScrollFrame(()=>{const s=outer.current,t=track.current,v=viewport.current;if(!s||!t||!v)return;const desktop=canPin();const distance=desktop?Math.max(0,t.scrollWidth-v.clientWidth+parseFloat(getComputedStyle(v).paddingLeft)+parseFloat(getComputedStyle(v).paddingRight)):0;const run=desktop?Math.ceil(distance*1.15):0;const val=`${run}px`;if(s.style.getPropertyValue('--rail-run')!==val)s.style.setProperty('--rail-run',val);const p=desktop?pinProgress(s,pin.current):0;t.style.transform=desktop?`translate3d(${-p*distance}px,0,0)`:'';s.style.setProperty('--rail-progress',String(p));const next=Math.min(services.length-1,Math.round(p*(services.length-1)));setActive(old=>old===next?old:next);},true);
 const focusCard=(i)=>{if(!canPin())return;const s=outer.current,p=pin.current,v=viewport.current,t=track.current,c=t?.children[i];if(!s||!p||!v||!c)return;v.scrollLeft=0;const r=c.getBoundingClientRect(),vr=v.getBoundingClientRect();if(r.left>=vr.left-1&&r.right<=vr.right+1)return;const distance=Math.max(1,t.scrollWidth-v.clientWidth+parseFloat(getComputedStyle(v).paddingLeft)+parseFloat(getComputedStyle(v).paddingRight));const progress=clamp((c.offsetLeft+c.offsetWidth/2-v.clientWidth/2)/distance);const top=parseFloat(getComputedStyle(p).top)||0;window.scrollTo({top:scrollY+s.getBoundingClientRect().top-top+progress*(s.offsetHeight-p.offsetHeight),behavior:'instant'});};
 return <section ref={outer} id="our-expertise" className="cine-rail" aria-labelledby="services-heading"><div ref={pin} className="cine-rail-pin">
  <div className="container-wide cine-rail-heading"><div><p className="eyebrow">02 / Our expertise</p><h2 id="services-heading" className="cine-heading">Everything it takes.<br/><em>Nothing left to chance.</em></h2></div><Link className="cine-text-link" to="/services">Explore all services <ArrowUpRight size={18}/></Link></div>
  <div ref={viewport} className="cine-rail-viewport"><div ref={track} className="cine-rail-track">{services.map((service,i)=><article key={service.id} className="cine-service"><div className="cine-service-image"><img srcSet={responsiveImages[serviceImages[i]]} sizes="(max-width: 639px) 100vw, 50vw" width={imageDimensions[serviceImages[i]]?.[0]} height={imageDimensions[serviceImages[i]]?.[1]} src={serviceImages[i]} alt={`Illustrative ${service.title.toLowerCase()} concept`} loading="lazy" decoding="async"/><span className="cine-service-no">0{i+1} / 06</span><service.icon size={22} strokeWidth={1.5} className="cine-service-icon"/></div><div className="cine-service-copy"><p className="cine-index">{service.title}</p><h3>{service.tagline}</h3><p>{service.description}</p><Link onFocus={()=>focusCard(i)} to={service.path} className="cine-text-link">Discover service <ArrowUpRight size={16}/></Link></div></article>)}</div></div>
  <div className="container-wide cine-rail-bottom"><span>0{active+1} / 06</span><div className="cine-rail-meter"><span/></div><span>SCROLL TO EXPLORE <MoveRight size={17}/></span></div>
 </div></section>;
}
