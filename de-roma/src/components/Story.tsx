import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Story() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.story-panel');
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1,
          end: () => '+=' + (containerRef.current?.offsetWidth || 0) * 2,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stories = [
    {
      img: '/images/story-farm.png',
      title: 'The Farm',
      desc: 'Sourcing the finest, ripest fruits directly from local farms. No purees. No syrups.',
    },
    {
      img: '/images/story-fruits.png',
      title: 'The Ingredients',
      desc: 'Real Alphonso mangoes, wild Sitaphal, and rich pistachios. Nature provides our palette.',
    },
    {
      img: '/images/story-process.png',
      title: 'The Process',
      desc: 'Authentic Italian churning techniques for an impossibly creamy, dense, and rich texture.',
    },
    {
      img: '/images/enjoyment.png',
      title: 'The Experience',
      desc: 'A moment of unhurried joy in every spoonful. From farm, to spoon.',
    },
  ];

  return (
    <section id="story" className="overflow-hidden bg-deroma-bg text-deroma-chocolate">
      <div ref={containerRef} className="h-screen flex flex-nowrap w-[400vw]">
        {stories.map((story, i) => (
          <div key={i} className="story-panel w-screen h-full flex flex-col md:flex-row items-center justify-center p-8 md:p-24 shrink-0 relative">
            <div className="w-full md:w-1/2 h-1/2 md:h-[70vh] relative rounded-2xl overflow-hidden shadow-2xl">
              <img src={story.img} alt={story.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20"></div>
            </div>
            <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-24 flex flex-col justify-center">
              <span className="font-sans text-sm tracking-[0.3em] uppercase text-deroma-chocolate/60 mb-4 block">Chapter 0{i + 1}</span>
              <h2 className="text-5xl md:text-7xl font-serif font-medium mb-6">{story.title}</h2>
              <p className="text-xl md:text-2xl font-accent leading-relaxed text-deroma-chocolate/80 max-w-lg">
                {story.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
