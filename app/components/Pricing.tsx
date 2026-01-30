'use client';
import React, { useState, useEffect, useRef } from 'react';

const videos = [
  { id: '1', title: 'Arrival', video: '/g1.mp4' },
  { id: '2', title: 'Product Unboxing: Smartwatch', video: '/g2.mp4' },
];

const Pricing = () => {
  const [active, setActive] = useState<string | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);

  // close modal on Escape
  React.useEffect(() => {
    if (!active) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [active]);

  return (
    <section id="product" className="bg-transparent py-20 -ml-5 -mt-16 p-4 pl-3">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <p className="text-sm font-bold text-gray-500">Product</p>
          <h2 className="mt-4 text-xl md:text-5xl font-semibold">PRODUCT UNBOXING</h2>
          <p className="mt-4 text-gray-600">Discover the latest arrivals  watch short unboxing videos and first impressions.</p>
        </div>

        <div className="mt-12 grid gap-8 grid-cols-1 px-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((v) => (
            <div key={v.id} className="bg-white/4  rounded-lg border border-gray-100 p-4 flex flex-col">
              <div className="relative overflow-hidden rounded-md">
                <video src={v.video} className="w-full h-64 object-cover rounded-md" muted loop playsInline autoPlay />

                <button
                  onClick={() => setActive(v.video)}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 text-white"
                  aria-label={`Play ${v.title}`}
                >
                  <div className="bg-white/90 rounded-full p-3 text-black text-xl">▶</div>
                </button>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-semibold">{v.title}</h3>
                <p className="text-sm text-gray-600 mt-2">Quick unboxing and first impressions.</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-blue-400/20 backdrop-blur-sm p-4"
          onClick={(e) => { if (!mediaRef.current || !mediaRef.current.contains(e.target as Node)) setActive(null); }}
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-transparent rounded-lg max-w-[min(1200px,90vw)] w-auto overflow-visible">
            <div className="flex justify-end p-2">
              <button onClick={() => setActive(null)} className="text-white bg-black/30 px-3 py-1 rounded">Close</button>
            </div>
            <div className="flex justify-center items-center p-4" ref={mediaRef}>
              {active.endsWith('.mp4') ? (
                <video src={active} controls autoPlay className="mx-auto block w-auto h-auto max-w-[90vw] max-h-[90vh]" onClick={(e) => e.stopPropagation()} />
              ) : (
                <iframe src={active} title="Unboxing video" allowFullScreen className="mx-auto block w-auto h-auto max-w-[90vw] max-h-[90vh]" />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Pricing;
