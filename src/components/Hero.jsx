import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight,ArrowRight,ArrowDown,Check} from 'lucide-react';
import RestaurantStudio from './RestaurantStudio';
export default function Hero(){return <section className="cm-hero" aria-label="Restaurant and café setup consultancy">
 <div className="container-wide cm-hero-layout">
  <div className="cm-hero-copy">
   <p className="eyebrow cm-hero-eyebrow"><span>Restaurant & café consultancy</span></p>
   <h1 className="cm-hero-title">Great spaces.<br/> <em>Greater</em><br className="hidden lg:block"/> <em>possibilities.</em></h1>
   <p className="cm-hero-description">Your restaurant deserves more than a beautiful interior. We bring strategy, design, culinary expertise and operational planning together — from your first idea to opening day.</p>
   <div className="cm-hero-cta"><Link className="btn-primary" to="/contact">Plan my restaurant <ArrowUpRight size={18}/></Link><Link className="btn-outline" to="/services">Explore our services <ArrowRight size={17}/></Link></div>
   <div className="cm-hero-proof"><span><Check size={15}/> End-to-end planning</span><span><Check size={15}/> Built around your business</span></div>
  </div>
  <RestaurantStudio/>
 </div>
 <div className="container-wide cm-hero-bottom"><a href="#our-expertise"><ArrowDown size={15}/> Discover the journey</a><span>STRATEGY <i/> SPACE <i/> EXPERIENCE</span></div>
 </section>}
