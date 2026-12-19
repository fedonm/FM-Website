import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { galleryData } from '../data';
import { GalleryItem } from '../types';
import { LightboxModal } from './LightboxModal';
import { Atom, FlaskConical, BookOpen, User, Maximize2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const GallerySection: React.FC = () => {
  const { language } = useApp();
  const data = galleryData[language];
  
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const openLightbox = (item: GalleryItem) => {
    setSelectedItem(item);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const handlePrev = () => {
    if (!selectedItem) return;
    const currentIndex = data.items.findIndex((i) => i.id === selectedItem.id);
    const prevIndex = (currentIndex - 1 + data.items.length) % data.items.length;
    setSelectedItem(data.items[prevIndex]);
  };

  const handleNext = () => {
    if (!selectedItem) return;
    const currentIndex = data.items.findIndex((i) => i.id === selectedItem.id);
    const nextIndex = (currentIndex + 1) % data.items.length;
    setSelectedItem(data.items[nextIndex]);
  };

  const renderIcon = (type: GalleryItem['placeholderType']) => {
    switch (type) {
      case 'radiochemistry':
        return <Atom className="w-8 h-8 text-teal-500 group-hover:rotate-45 transition-transform duration-500" />;
      case 'spectroscopy':
        return <FlaskConical className="w-8 h-8 text-cyan-500 group-hover:-rotate-12 transition-transform duration-500" />;
      case 'teaching':
        return <BookOpen className="w-8 h-8 text-amber-500 group-hover:scale-110 transition-transform duration-500" />;
      default:
        return <User className="w-8 h-8 text-teal-500 group-hover:scale-110 transition-transform duration-500" />;
    }
  };

  return (
    <section id="gallery" className="py-5 sm:py-10 md:py-12 lg:py-14 relative scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-4 sm:mb-7 md:mb-10 lg:mb-12">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-teal-700 dark:text-teal-400 uppercase mb-1.5 sm:mb-2 font-medium">
            <span>05</span>
            <span>—</span>
            <span>{language === 'el' ? 'Οπτικό Αρχείο' : 'Visual Record'}</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-normal text-stone-900 dark:text-stone-100 tracking-tight leading-tight">
            {data.heading}
          </h2>
          <p className="mt-2 sm:mt-4 text-stone-600 dark:text-stone-400 text-sm sm:text-lg leading-snug sm:leading-relaxed font-sans font-light">
            {data.subheading}
          </p>
        </div>

        {/* Editorial Gallery Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {data.items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => openLightbox(item)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 hover:border-teal-500/60 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image / Artwork Area */}
              <div className="relative aspect-4/3 bg-stone-100 dark:bg-stone-950 flex flex-col items-center justify-center overflow-hidden">
                {item.imageSrc ? (
                  <img 
                    src={item.imageSrc} 
                    alt={item.title} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="p-4 rounded-full bg-white dark:bg-stone-900 shadow-sm border border-stone-200/60 dark:border-stone-800">
                    {renderIcon(item.placeholderType)}
                  </div>
                )}

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs">
                  <span className="px-3 py-1.5 rounded-full bg-white/90 dark:bg-stone-900/90 text-stone-900 dark:text-stone-100 text-xs font-mono font-medium flex items-center gap-1.5 shadow-sm">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{language === 'el' ? 'Προβολή' : 'View'}</span>
                  </span>
                </div>
              </div>

              {/* Caption Area */}
              <div className="p-2.5 sm:p-4 lg:p-5 space-y-1 sm:space-y-1.5">
                <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-teal-700 dark:text-teal-400 font-semibold block leading-tight">
                  {item.category}
                </span>
                <h3 className="font-serif text-sm sm:text-lg font-medium text-stone-900 dark:text-stone-100 group-hover:text-teal-800 dark:group-hover:text-teal-300 transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-stone-500 dark:text-stone-400 line-clamp-2 font-sans leading-snug sm:leading-relaxed">
                  {item.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        item={selectedItem}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onPrev={handlePrev}
        onNext={handleNext}
        language={language}
      />
    </section>
  );
};
