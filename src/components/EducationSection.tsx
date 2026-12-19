import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { educationData } from "../data";
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const EducationSection: React.FC = () => {
  const { language } = useApp();
  const data = educationData[language];
  const [expandedIndices, setExpandedIndices] = useState<number[]>([]); // Collapsed by default

  const toggleExpand = (idx: number) => {
    if (expandedIndices.includes(idx)) {
      setExpandedIndices(expandedIndices.filter((i) => i !== idx));
    } else {
      setExpandedIndices([...expandedIndices, idx]);
    }
  };

  return (
    <section
      id="education"
      className="py-5 sm:py-10 md:py-12 lg:py-14 relative scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-4 sm:mb-7 md:mb-10 lg:mb-12">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-teal-700 dark:text-teal-400 uppercase mb-1.5 sm:mb-2 font-medium">
            <span>02</span>
            <span>—</span>
            <span>
              {language === "el"
                ? "Εκπαίδευση & Έρευνα"
                : "Education & Research"}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-normal text-stone-900 dark:text-stone-100 tracking-tight leading-tight">
            {data.heading}
          </h2>
          <p className="mt-2 sm:mt-4 text-stone-600 dark:text-stone-400 text-sm sm:text-lg leading-snug sm:leading-relaxed font-sans font-light">
            {data.subheading}
          </p>
        </div>

        {/* Sophisticated Vertical Timeline */}
        <div className="relative pl-5 sm:pl-6 md:pl-10 border-l border-stone-300 dark:border-stone-800 space-y-4 sm:space-y-6 md:space-y-8 lg:space-y-10">
          {data.items.map((item, idx) => {
            const isExpanded = expandedIndices.includes(idx);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Timeline node marker */}
                <div className="absolute -left-[27px] sm:-left-[31px] md:-left-[47px] top-2 sm:top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white dark:bg-stone-950 border-2 border-teal-600 dark:border-teal-400 group-hover:scale-125 transition-transform duration-300 ring-4 ring-[#fcfbf9] dark:ring-[#0e1013]" />

                {/* Timeline Card */}
                <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/80 dark:border-stone-800 p-3.5 sm:p-5 lg:p-7 shadow-xs hover:shadow-md transition-all">
                  {/* Top Header: Period, Degree, Institution */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3">
                    <div>
                      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                        <span className="font-mono text-[11px] sm:text-xs font-semibold px-2 sm:px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
                          {item.period}
                        </span>
                        {item.highlightBadge && (
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 font-semibold border border-teal-300/60 dark:border-teal-800/60">
                            {item.highlightBadge}
                          </span>
                        )}
                        {item.grade && (
                          <span className="font-mono text-[11px] sm:text-xs text-amber-700 dark:text-amber-400 font-medium">
                            {language === "el"
                              ? `Βαθμός: ${item.grade}`
                              : `Grade: ${item.grade}`}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-lg sm:text-2xl font-medium text-stone-900 dark:text-stone-100 mt-1.5 sm:mt-2.5 leading-snug sm:leading-normal">
                        {item.degree}
                      </h3>

                      <p className="text-xs sm:text-sm font-sans font-medium text-teal-700 dark:text-teal-400 mt-0.5">
                        {item.field}
                      </p>

                      <div className="flex items-center gap-2 sm:gap-4 text-[11px] sm:text-xs text-stone-500 dark:text-stone-400 mt-1 sm:mt-2 font-mono flex-wrap">
                        <span className="font-medium text-stone-700 dark:text-stone-300">
                          {item.institution}
                        </span>
                        {item.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-stone-400" />
                            <span>{item.location}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Expand/Collapse details toggle button */}
                    <button
                      type="button"
                      onClick={() => toggleExpand(idx)}
                      className="self-start text-xs font-mono text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                      aria-label={
                        isExpanded ? "Collapse details" : "Expand details"
                      }
                    >
                      <span>
                        {isExpanded
                          ? language === "el"
                            ? "Σύμπτυξη"
                            : "Less"
                          : language === "el"
                            ? "Λεπτομέρειες"
                            : "Details"}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Expandable Details Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-stone-100 dark:border-stone-800 space-y-1.5 sm:space-y-2 overflow-hidden"
                      >
                        {item.details.map((detail, dIdx) => (
                          <div
                            key={dIdx}
                            className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-snug sm:leading-relaxed"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
