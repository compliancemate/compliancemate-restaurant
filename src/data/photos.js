// Remote editorial stock photography, with the original project images as local fallbacks.
const photos = {
  '/images/hero.jpeg': '1517248135467-4c7edcad34c4',
  '/images/location.jpeg': '1552566626-52f8b828add9',
  '/images/menu.jpeg': '1547592180-85f173990554',
  '/images/finance.jpeg': '1454165804606-c3d57bc86b40',
  '/images/chef.jpeg': '1551218808-94e220e084d2',
  '/images/launch.jpeg': '1559339352-11d035aa65de',
  '/images/cafe.jpeg': '1501339847302-ac426a4a7cbb',
  '/images/kitchen.jpeg': '1556911220-bff31c812dba',
  '/images/compliance.jpeg': '1450101499163-c8848c66ca85',
};
export const fallbackPhoto = (src) => ({'/images/cafe.jpeg':'/images/hero.jpeg','/images/kitchen.jpeg':'/images/chef.jpeg','/images/compliance.jpeg':'/images/finance.jpeg'}[src] || src);
export const photoUrl = (src, width=1200) => photos[src] ? `https://images.unsplash.com/photo-${photos[src]}?auto=format&fit=crop&w=${width}&q=82` : src;
export default photos;
