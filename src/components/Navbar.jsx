import React,{useState,useEffect} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {Menu,X,ChevronDown,ArrowUpRight,Phone} from 'lucide-react';
import services from '../data/services';
const links=[['Home','/'],['About','/about'],['Insights','/blogs'],['Contact','/contact']];
export default function Navbar(){
 const [mobile,setMobile]=useState(false),[dropdown,setDropdown]=useState(false); const {pathname}=useLocation();
 useEffect(()=>{setMobile(false);setDropdown(false)},[pathname]);
 const navClass=({isActive})=>`relative py-2 text-sm font-bold transition-colors duration-300 hover:text-secondary after:absolute after:bottom-0 after:left-0 after:h-px after:bg-accent after:transition-all after:duration-300 ${isActive?'text-secondary after:w-full':'text-primary after:w-0 hover:after:w-full'}`;
 return <header className='sticky top-0 z-50 bg-surface border-b border-border'>
  <div className='bg-primary text-white'><div className='container-wide flex items-center justify-between py-1.5 text-[11px] tracking-wide'><span className='hidden sm:block'>Hospitality consultancy · Concept to launch</span><a className='ml-auto inline-flex items-center gap-2 hover:text-accent' href='tel:+919773870268'><Phone size={13}/> +91 97738 70268</a></div></div>
  <div className='container-wide flex h-[76px] items-center justify-between gap-5'>
   <Link to='/' aria-label='Compliance Mate homepage' className='shrink-0'><img src='/images/logo.webp' alt='Compliance Mate Restaurant & Cafe Setup' width='175' height='72' className='w-[150px] sm:w-[176px] h-[65px] object-contain'/></Link>
   <nav aria-label='Main navigation' className='hidden lg:flex items-center gap-8' onKeyDown={e=>{if(e.key==='Escape')setDropdown(false)}}>
    {links.slice(0,2).map(([label,path])=><NavLink key={path} end={path==='/'} to={path} className={navClass}>{label}</NavLink>)}
    <div className='relative py-5' onMouseEnter={()=>setDropdown(true)} onMouseLeave={()=>setDropdown(false)}><button type='button' aria-expanded={dropdown} aria-controls='desktop-services' onClick={()=>setDropdown(v=>!v)} className={`inline-flex items-center gap-1 font-bold text-sm ${pathname.startsWith('/services')?'text-secondary':'text-primary'}`}>Services <ChevronDown size={15} className={`transition-transform ${dropdown?'rotate-180':''}`}/></button>{dropdown&&<div id='desktop-services' className='absolute top-full left-1/2 -translate-x-1/2 w-72 border border-border rounded-xl bg-surface p-2 shadow-sm'><Link to='/services' className='block p-3 text-secondary font-bold text-sm hover:bg-background rounded-lg'>All services</Link>{services.map(s=><Link key={s.id} to={s.path} className='flex items-center gap-3 px-3 py-2.5 rounded-lg text-primary hover:bg-background text-sm'><s.icon size={17} className='text-accent'/>{s.title}</Link>)}</div>}</div>
    {links.slice(2).map(([label,path])=><NavLink key={path} to={path} className={navClass}>{label}</NavLink>)}
   </nav>
   <Link to='/contact' className='btn-primary hidden lg:inline-flex'>Book consultation <ArrowUpRight size={17}/></Link>
   <button type='button' aria-label={mobile?'Close navigation':'Open navigation'} aria-expanded={mobile} aria-controls='mobile-nav' onClick={()=>setMobile(v=>!v)} className='lg:hidden p-3 text-primary rounded-lg border border-border'>{mobile?<X size={23}/>:<Menu size={23}/>}</button>
  </div>
  {mobile&&<nav id='mobile-nav' aria-label='Mobile navigation' className='lg:hidden bg-surface border-t border-border container-wide py-4 max-h-[75dvh] overflow-y-auto flex flex-col gap-2'>{links.slice(0,2).map(([l,p])=><NavLink key={p} to={p} className={navClass} onClick={()=>setMobile(false)}>{l}</NavLink>)}<button onClick={()=>setDropdown(v=>!v)} aria-expanded={dropdown} className='flex justify-between py-2 text-primary font-bold text-sm'>Services <ChevronDown size={17}/></button>{dropdown&&<div className='bg-background rounded-lg p-3 space-y-2'><Link className='block text-secondary font-bold text-sm' to='/services' onClick={()=>setMobile(false)}>All services</Link>{services.map(s=><Link className='block py-1 text-sm text-primary' key={s.id} to={s.path} onClick={()=>setMobile(false)}>{s.title}</Link>)}</div>}{links.slice(2).map(([l,p])=><NavLink key={p} to={p} className={navClass}>{l}</NavLink>)}<Link className='btn-primary mt-2' to='/contact' onClick={()=>setMobile(false)}>Book consultation <ArrowUpRight size={17}/></Link></nav>}
 </header>
}
