import React from 'react';

const logos = [
  { name: 'Jay Rubber', src: '/brand/jay_rubber_logo_retina.png' },
  { name: 'DR Enterprise', src: '/brand/dr-enterprise-logo.png' },
  { name: 'KB', src: '/brand/k.b_logo.png' },
  { name: 'Chandra', src: '/brand/Chandra-Logo.png' },
  { name: 'HLCG', src: '/brand/HLCG.jpeg' },
  { name: 'Harikrishna', src: '/brand/Harikrishna.jpeg' },
  { name: 'NeelKanth', src: '/brand/NeelKanth.jpeg' },
  { name: 'Safe Services', src: '/brand/SafeServices.jpeg' },
  { name: 'Sai Enterprise', src: '/brand/Sai-enterprise.jpeg' },
];

const allLogos = [...logos, ...logos];

export const BrandMarquee: React.FC = () => {
  return (
    <section className="border-y border-slate-200 bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-slate-500">Trusted by growing businesses across industries</p>
      </div>
      <div
        className="relative mt-6 overflow-hidden"
        style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)' }}
      >
        <div className="flex w-max items-center gap-14" style={{ animation: 'marqueeSlide 28s linear infinite' }}>
          {allLogos.map((logo, index) => (
            <img
              key={`${logo.name}-${index}`}
              src={logo.src}
              alt={logo.name}
              loading="lazy"
              className="h-10 w-auto object-contain grayscale transition duration-300 hover:grayscale-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
