import React from 'react';
import photos, { photoUrl, fallbackPhoto } from '../data/photos';
export default function Photo({src, alt='', eager=false, loading, sizes='(min-width: 1024px) 50vw, 100vw', ...props}) {
  const remote=Boolean(photos[src]);
  return <img {...props} alt={alt} src={photoUrl(src, 1200)} srcSet={remote ? [640,1000,1600,2000].map(w=>`${photoUrl(src,w)} ${w}w`).join(', ') : undefined} sizes={remote?sizes:undefined} loading={eager?'eager':loading||'lazy'} decoding='async' fetchPriority={eager?'high':undefined} onError={e=>{const el=e.currentTarget;if(el.dataset.fallback)return;el.dataset.fallback='true';el.removeAttribute('srcset');el.removeAttribute('sizes');el.src=fallbackPhoto(src);}} />;
}
