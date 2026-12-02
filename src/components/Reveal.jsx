import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
export default function Reveal(){
 const {pathname}=useLocation();
 useEffect(()=>{
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const elements=[...document.querySelectorAll('main [data-reveal], main section:not(:first-child) > .max-w-7xl')];
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('reveal-pending');e.target.classList.add('reveal-visible');observer.unobserve(e.target);}}),{threshold:.08});
  const pending=elements.map(el=>el.getBoundingClientRect().top>window.innerHeight-30);
  elements.forEach((el,i)=>{el.setAttribute('data-reveal','');if(pending[i])el.classList.add('reveal-pending');observer.observe(el);});
  return ()=>observer.disconnect();
 },[pathname]);
 return null;
}
