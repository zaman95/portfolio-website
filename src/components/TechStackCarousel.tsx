'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

type TechItem = {
  name: string;
  url?: string;
};

const si = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

// Use colored icons where available (Simple Icons default color).
// Keep text fallbacks for items without reliable icon slugs.
const techStack: TechItem[] = [
  { name: 'Next.js', url: si('nextdotjs') },
  { name: 'React', url: si('react') },
  { name: 'React Native', url: si('react') },
  { name: 'TypeScript', url: si('typescript') },
  { name: 'JavaScript', url: si('javascript') },
  { name: 'Redux Toolkit', url: si('redux') },
  { name: 'React Query', url: si('reactquery') },
  { name: 'Tailwind CSS', url: si('tailwindcss') },
  { name: 'Material UI', url: si('mui') },
  { name: 'Styled Components', url: si('styledcomponents') },
  { name: 'Storybook', url: si('storybook') },
  { name: 'Jest', url: si('jest') },
  { name: 'React Testing', url: si('testinglibrary') },
  { name: 'Cypress', url: si('cypress') },
  // { name: "Playwright", url: si("playwright") }, // not found
  { name: 'Node.js', url: si('nodedotjs') },
  { name: 'GraphQL', url: si('graphql') },
  { name: 'PostgreSQL', url: si('postgresql') },
  { name: 'MongoDB', url: si('mongodb') },
  { name: 'MySQL', url: si('mysql') },
  { name: 'AWS', url: si('alamy') },
  { name: 'Docker', url: si('docker') },
];

export default function TechStackCarousel() {
  return (
    <>
      <style>{`
        .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>
      <div className='w-full overflow-hidden opacity-80 hover:opacity-100 transition-opacity duration-300'>
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={3}
          breakpoints={{
            640: { slidesPerView: 4, spaceBetween: 40 },
            768: { slidesPerView: 5, spaceBetween: 50 },
            1024: { slidesPerView: 7, spaceBetween: 60 },
          }}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          speed={4000}
          loop={true}
          allowTouchMove={false}
          className='mySwiper flex justify-center items-center h-24'
        >
          {techStack.map((tech, index) => (
            <SwiperSlide
              key={index}
              className='flex flex-col justify-center items-center gap-3 !h-full group'
            >
              {tech.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={tech.url}
                  alt={tech.name}
                  className='max-h-[35px] w-auto object-contain mx-auto opacity-90 group-hover:opacity-100 transition-opacity'
                />
              ) : (
                <div className='h-[35px]' />
              )}
              <span className='text-xs font-mono text-white/50 group-hover:text-white/90 transition-colors mt-2 whitespace-nowrap'>
                {tech.name}
              </span>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
