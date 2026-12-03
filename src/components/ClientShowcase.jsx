import React, { useState } from 'react';

// Use approved local brand assets here when available. External artwork is
// sourced from KFC's media-assets page. Sandoz and Bharat Chicken Inn use supplied local artwork.
const clients = [
  { name: 'KFC', logo: 'https://cdn.sanity.io/images/kbqq3e0r/production/afcc23c7797d1ad1d55bd0e200e2128cfe163eba-4096x3802.png?w=320&q=85', width: 320, height: 297 },
  { name: 'McDonald’s', logo: '/images/clients/mcdonalds.png', width: 273, height: 239 },
  { name: 'Sandoz', logo: '/images/clients/sandoz.png', width: 447, height: 447 },
  { name: 'Bharat Chicken Inn', logo: '/images/clients/bharat-chicken-inn.jpg', width: 225, height: 225 },
];

function ClientTile({ client }) {
  const [failed, setFailed] = useState(false);
  const showLogo = client.logo && !failed;
  return (
    <li className="group flex min-w-0 flex-col items-center justify-center gap-3 rounded-lg border border-border bg-surface px-3 py-5 sm:px-5 sm:py-6 motion-safe:transition-colors motion-safe:duration-300 hover:border-accent">
      <div className="flex h-20 w-full items-center justify-center sm:h-24">
        {showLogo ? (
          <img
            src={client.logo}
            alt={`${client.name} logo`}
            width={client.width}
            height={client.height}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full max-w-[152px] object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
          />
        ) : (
          <span className="max-w-[180px] text-center font-heading text-[22px] font-semibold leading-tight text-primary sm:text-[26px]" aria-hidden="true">
            {client.name}
          </span>
        )}
      </div>
      <span className="text-center text-[10px] font-bold uppercase leading-relaxed tracking-[.12em] text-muted sm:text-[11px]">{client.name}</span>
    </li>
  );
}

export default function ClientShowcase() {
  return (
    <section aria-labelledby="client-showcase-heading" className="border-y border-border bg-background py-10 md:py-14">
      <div className="container-wide" data-reveal>
        <div className="mb-6 text-center md:mb-8">
          <p className="eyebrow justify-center">Our client portfolio</p>
          <h2 id="client-showcase-heading" className="cine-heading mt-3 !text-[36px] sm:!text-[44px]">Our <em>clients.</em></h2>
        </div>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4" aria-label="Client brands">
          {clients.map((client) => <ClientTile key={client.name} client={client} />)}
        </ul>
      </div>
    </section>
  );
}
