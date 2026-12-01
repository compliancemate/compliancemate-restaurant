import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight,Check} from 'lucide-react';
import Photo from './Photo';
export default function ServiceCard({service:s}){const Icon=s.icon;return <article data-reveal className='group h-full flex flex-col rounded-xl border border-border bg-surface overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent'>
 <div className='photo-zoom relative h-52 sm:h-56 bg-background'><Photo src={s.image||'/images/compliance.jpeg'} alt={s.title} className='w-full h-full object-cover' sizes='(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw'/><span className='absolute top-4 left-4 bg-surface text-primary font-bold tracking-widest text-xs rounded-md px-3 py-2'>0{s.id} / EXPERTISE</span></div>
 <div className='p-6 flex flex-col flex-1'><Icon className='text-accent' size={29} strokeWidth={1.6}/><h3 className='mt-3 text-[23px] leading-tight font-heading text-primary'>{s.title}</h3><p className='mt-3 text-sm leading-relaxed text-body'>{s.description}</p><ul className='mt-5 space-y-2'>{s.features.slice(0,3).map(f=><li key={f} className='flex gap-2 items-start text-sm text-body'><Check size={16} className='text-secondary shrink-0 mt-1'/>{f}</li>)}</ul><Link to={s.path} className='mt-auto pt-5 text-sm font-bold text-secondary flex items-center justify-between gap-2'><span className='border-b border-accent pb-1'>Explore service</span><ArrowUpRight size={20} className='transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1'/></Link></div>
 </article>}
