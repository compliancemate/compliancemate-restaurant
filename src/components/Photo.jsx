import React from 'react';
import responsiveImages from '../data/responsiveImages';
import imageDimensions from '../data/imageDimensions';
import photos, { photoUrl, fallbackPhoto } from '../data/photos';
export default function Photo({src, alt='', eager=false, loading, sizes='(min-width: 1024px) 50vw, 100vw', ...props}) {
  const remote=Boolean(photos[src]);
  const dims=!remote?imageDimensions[src]:undefined;
  return <img width={dims?.[0]} height={dims?.[1]} {...props} alt={alt} src={photoUrl(src, 1200)} srcSet={remote ? [320,480,640,1000,1600,2000].map(w=>`${photoUrl(src,w)} ${w}w`).join(', ') : responsiveImages[src]} sizes={(remote||responsiveImages[src])?sizes:undefined} loading={eager?'eager':loading||'lazy'} decoding='async' fetchPriority={eager?'high':undefined} onError={e=>{const el=e.currentTarget;if(el.dataset.fallback)return;el.dataset.fallback='true';el.removeAttribute('srcset');el.removeAttribute('sizes');el.src=fallbackPhoto(src);}} />;
}
