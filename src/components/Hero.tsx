import React from 'react';
import { useApp } from '../context/AppContext';
import { heroData } from '../data';
import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { InteractiveFlask } from './InteractiveFlask';

export const Hero: React.FC = () => {
  const { language } = useApp();
  const data = heroData[language];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex items-center pt-20 pb-5 sm:pt-24 sm:pb-9 md:pt-28 md:pb-10 lg:pt-32 lg:pb-12 overflow-hidden scroll-mt-24"
    >
      {/* Subtle radial glow top-right for light/dark depth */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-teal-500/5 dark:bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Container: Reorganized for balanced phone, tablet, and desktop flow */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-[auto_1fr] sm:grid-cols-12 gap-x-3 gap-y-3.5 sm:gap-x-5 md:gap-x-7 lg:gap-x-12 sm:gap-y-0 items-center w-full">
          
          {/* Main Editorial Column (Left on tablet/desktop; unwrapped on phone so portrait + flask pair side-by-side) */}
          <div className="contents sm:block sm:col-span-8 lg:col-span-7 sm:space-y-4 md:space-y-5 lg:space-y-6">
            
            {/* Main Name Heading, Subtitle & Inline Profile Picture */}
            <div className="contents sm:flex sm:flex-row sm:items-center sm:justify-start sm:gap-4 md:gap-6 lg:gap-7">
              {/* Name and Title text */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="order-3 col-span-2 sm:order-none space-y-1 sm:space-y-1.5 lg:space-y-2"
              >
                <h1 className="font-serif text-3xl sm:text-[34px] md:text-[42px] lg:text-5xl font-normal tracking-tight text-stone-900 dark:text-slate-50 leading-[1.08]">
                  {data.greeting}
                </h1>
                <p className="font-sans font-medium text-teal-700 dark:text-teal-400 tracking-wide text-[20px] leading-[24px] sm:text-[18px] sm:leading-[22px] md:text-[21px] md:leading-[25px] lg:text-[23px] lg:leading-[27px]">
                  {data.subtitle}
                </p>
              </motion.div>

              {/* Integrated Portrait Box positioned beside flask on phone and beside name on tablet/desktop */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="order-1 col-start-1 row-start-1 sm:order-none sm:col-start-auto sm:row-start-auto shrink-0 text-left ml-[0px]"
              >
                <div className="relative rounded-2xl bg-white/90 dark:bg-[#131f36]/90 border border-stone-200/90 dark:border-slate-800 p-1.5 shadow-md backdrop-blur-xs w-[101px] h-[130px] sm:w-[112px] sm:h-[140px] md:w-32 md:h-40">
                  <div className="relative w-full h-full rounded-xl overflow-hidden bg-stone-100 dark:bg-[#0c1524] border border-stone-200/60 dark:border-slate-800/80 shadow-inner">
                    <img
                      src="/profile-photo.webp"
                      alt={language === 'el' ? 'Φαίδων Μεσθανεύς' : 'Fedon Mesthanefs'}
                      width={512}
                      height={476}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="w-full h-full object-cover object-top rounded-xl transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Philosophy tagline */}
            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="order-4 col-span-2 sm:order-none border-l-2 border-teal-600/60 dark:border-teal-400/60 pl-3 sm:pl-4 py-1 sm:py-1.5 text-sm sm:text-base lg:text-lg text-stone-700 dark:text-slate-300 font-serif italic"
            >
              {language === 'el' ? '«' : '"'}{data.tagline}{language === 'el' ? '»' : '"'}
            </motion.blockquote>

            {/* Bio paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="order-5 col-span-2 sm:order-none text-stone-600 dark:text-slate-400 text-[13px] sm:text-sm lg:text-base leading-snug sm:leading-relaxed font-normal text-justify"
            >
              {data.description}
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="order-6 col-span-2 sm:order-none flex flex-wrap items-center gap-2.5 sm:gap-3 lg:gap-4 pt-0.5 sm:pt-1"
            >
              <button
                type="button"
                onClick={() => handleScrollTo('booking')}
                className="px-4 py-2 sm:px-5 sm:py-2.5 lg:px-6 lg:py-3 rounded-full bg-stone-900 dark:bg-teal-500 text-stone-50 dark:text-slate-950 font-medium text-xs sm:text-sm hover:bg-teal-700 dark:hover:bg-teal-400 hover:text-white transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2 group cursor-pointer font-sans"
                id="hero-book-btn"
              >
                <span>{data.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo('education')}
                className="px-4 py-2 sm:px-4 sm:py-2.5 lg:px-5 lg:py-3 rounded-full border border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-300 font-medium text-xs sm:text-sm hover:border-stone-900 dark:hover:border-slate-300 hover:text-stone-900 dark:hover:text-white transition-colors cursor-pointer"
                id="hero-explore-btn"
              >
                {data.secondaryCta}
              </button>
            </motion.div>

          </div>

          {/* Interactive Chemistry Flask (Beside portrait on phone; right column on tablet/desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="order-2 col-start-2 row-start-1 sm:order-none sm:col-start-auto sm:row-start-auto sm:col-span-4 lg:col-span-5 w-full min-w-0 flex items-center justify-center sm:block"
          >
            <InteractiveFlask language={language} />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
