'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Fullscript (Healthcare Platform)',
    category: 'Web Development',
    colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
    link: 'https://www.fullscript.com/',
    image: '/project-images/fullscript.png',
  },
  {
    title: 'Dubai Municipality – Food Safety Platform (UAE)',
    category: 'Web Development',
    colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
    link: 'https://montajiprd.dm.gov.ae',
    image: '/project-images/montaji.png',
  },
  {
    title: 'Healthcare Telemedicine Platform (UK)',
    category: 'Web Development',
    colSpan: 'col-span-1 md:col-span-2 lg:col-span-2',
    link: 'https://www.inductionhealthcare.com/capabilities/video-consultation',
    image: '/project-images/attendanywhere.png',
  },
  {
    title: 'IoT Device Management System (Denmark)',
    category: 'Web Development',
    colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
    link: 'https://v16.stokercloud.dk/#60213',
    image: '/project-images/stokercloud.png',
  },
  {
    title: 'IoT Flood Detection System (Denmark)',
    category: 'Web Development',
    colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
    link: 'https://cloud.uws.dk/',
    image: '/project-images/urbanwater.png',
  },
  {
    title: 'Foodkarma – Food waste reduction platform (React Native)',
    category: 'Mobile App',
    colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
    link: 'https://foodkarma.ae/',
    image: '/project-images/foodkarma.png',
  },
  {
    title: 'Mr Draper – E-Commerce Mobile App (React Native)',
    category: 'Mobile App',
    colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
    link: 'https://mrdraper.com/',
    image: '/project-images/mrdraper.png',
  },
];

export default function Work() {
  return (
    <section id='work' className='py-24 bg-[#0f0f0f]'>
      <div className='max-w-[1300px] w-full mx-auto px-6 md:px-12'>
        {/* Intro — full width (featured project block removed) */}
        <motion.div
          className='w-full mb-20'
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className='text-4xl md:text-5xl font-bold mb-6 tracking-tight'>
            My <br /> Work
          </h2>
          <p className='text-[var(--color-muted)] text-lg leading-relaxed max-w-4xl'>
            Product-oriented Senior Software Engineer building scalable web
            applications across healthcare, enterprise SaaS, and e-commerce.
            <br />
            Specialized in frontend architecture, scalable state management,
            performance optimization, and cloud deployment.
          </p>
        </motion.div>

        {/*
        <motion.div
          className='md:w-1/2 flex flex-col justify-center'
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className='flex items-center gap-4 mb-4'>
            <div className='w-12 h-[2px] bg-[var(--color-brand)]'></div>
            <h4 className='text-xl font-semibold uppercase tracking-wider text-white'>
              Featured Project
            </h4>
          </div>
          <h3 className='text-3xl font-bold mb-6'>Fullscript</h3>
          <a
            href='#work'
            className='inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-brand)] text-black font-semibold rounded-full hover:bg-white transition-colors w-fit group'
          >
            View Project
            <ArrowRight
              size={18}
              className='group-hover:translate-x-1 transition-transform'
            />
          </a>
        </motion.div>
        */}

        {/* Projects Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className={`group relative overflow-hidden rounded-xl bg-[#17161a] border border-white/5 aspect-[4/3] ${project.colSpan}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <a
                href={project.link}
                target='_blank'
                rel='noreferrer'
                className='absolute inset-0 cursor-pointer'
                aria-label={`Open ${project.title}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className='absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105'
                  loading='lazy'
                />

                {/* Base gradient for readability */}
                <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent' />

                {/* Hover Overlay */}
                <div className='absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />

                <div className='absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300'>
                  <h3 className='text-2xl font-bold text-white mb-2'>
                    {project.title}
                  </h3>
                  <span className='text-[var(--color-brand)] text-sm font-semibold tracking-wider uppercase'>
                    {project.category}
                  </span>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
