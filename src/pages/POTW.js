import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import { POTW_WEEKS, SEASON } from "../data/potwData";

const LEVEL_LABELS = { 0: "Level 0", 1: "Level 1", 2: "Level 2" };

// Level n fills n + 1 of the 3 segments — shows difficulty at a glance.
const LevelMeter = ({ level }) => (
  <span className="flex gap-1" aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className={`h-1.5 w-5 rounded-full ${
          i <= level ? "bg-[#66FCF1]" : "bg-[#45A29E]/25"
        }`}
      />
    ))}
  </span>
);

const POTW = () => {
  const releasedWeeks = POTW_WEEKS.map((w) => w.week);
  const latestWeek = Math.max(...releasedWeeks);

  // Open the newest week by default so visitors land on the current problems.
  const [selectedWeek, setSelectedWeek] = useState(latestWeek);
  const panelRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const activeWeek = POTW_WEEKS.find((w) => w.week === selectedWeek);

  const slots = Array.from({ length: SEASON.totalWeeks }, (_, i) => i + 1);

  const handleSelect = (weekNum) => {
    setSelectedWeek(weekNum);
    // On phones the levels open below the tiles, so bring them into view.
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView?.({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  return (
    <section
      id="potw"
      className="min-h-screen bg-[#0B0C10] text-[#C5C6C7] py-24 px-4 sm:px-8 border-t border-[#45A29E]/20"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 pb-6 border-b border-[#45A29E]/25">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#66FCF1]">
            POTW Series ⚡
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#C5C6C7]/80">
            Problem of the Week · Season{" "}
            <span className="font-mono text-white">{SEASON.label}</span>
          </p>
          <p className="mt-1 text-xs font-mono text-[#45A29E]">
            {releasedWeeks.length} of {SEASON.totalWeeks} weeks released
          </p>
        </div>

        {/* Week selector */}
        <div
          role="group"
          aria-label={`Weeks in season ${SEASON.label}`}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {slots.map((weekNum) => {
            const data = POTW_WEEKS.find((w) => w.week === weekNum);
            const isSelected = selectedWeek === weekNum;

            if (!data) {
              return (
                <div
                  key={weekNum}
                  aria-disabled="true"
                  className="rounded-xl border border-dashed border-[#45A29E]/30 px-4 py-3.5 flex flex-col justify-between min-h-[5.5rem] opacity-70"
                >
                  <span className="font-mono text-base font-bold text-[#C5C6C7]/70">
                    Week {weekNum}
                  </span>
                  <span className="text-xs font-mono text-[#45A29E] motion-safe:animate-pulse">
                    loading...
                  </span>
                </div>
              );
            }

            return (
              <button
                key={weekNum}
                type="button"
                onClick={() => handleSelect(weekNum)}
                aria-pressed={isSelected}
                aria-controls="potw-levels"
                className={`text-left rounded-xl border px-4 py-3.5 flex flex-col justify-between min-h-[5.5rem] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#66FCF1] ${
                  isSelected
                    ? "bg-[#66FCF1]/10 border-[#66FCF1] shadow-[0_0_18px_rgba(102,252,241,0.18)]"
                    : "bg-[#1F2833] border-[#45A29E]/30 hover:border-[#66FCF1]/70"
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-base font-bold ${
                      isSelected ? "text-[#66FCF1]" : "text-white"
                    }`}
                  >
                    Week {weekNum}
                  </span>
                  {weekNum === latestWeek && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#66FCF1] text-[#0B0C10] font-bold">
                      new
                    </span>
                  )}
                </span>
                <span className="text-xs text-[#C5C6C7]/80 leading-snug mt-2">
                  {data.theme}
                </span>
              </button>
            );
          })}
        </div>

        {/* Levels for the selected week */}
        <div
          id="potw-levels"
          ref={panelRef}
          role="region"
          aria-live="polite"
          aria-label={activeWeek ? `Week ${activeWeek.week} problems` : "Problems"}
          className="mt-10 scroll-mt-24"
        >
          {activeWeek ? (
            <motion.div
              key={activeWeek.week}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="text-2xl font-bold text-white mb-1">
                Week {activeWeek.week}
              </h3>
              <p className="text-sm text-[#C5C6C7]/80 mb-6">{activeWeek.theme}</p>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {activeWeek.levels.map((lvl) => (
                  <div
                    key={lvl.level}
                    className="bg-[#1F2833] border border-[#45A29E]/30 rounded-xl p-5 flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-bold text-[#66FCF1] font-mono">
                        {LEVEL_LABELS[lvl.level]}
                      </h4>
                      <LevelMeter level={lvl.level} />
                    </div>

                    <ul className="space-y-2.5 flex-1">
                      {lvl.problems.map((p) => (
                        <li key={p.url}>
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${p.title} on LeetCode (opens in a new tab)`}
                            className="group flex items-start justify-between gap-3 rounded-lg bg-[#0B0C10] border border-[#45A29E]/25 hover:border-[#66FCF1] px-3.5 py-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#66FCF1]"
                          >
                            <span className="text-sm font-medium text-white group-hover:text-[#66FCF1] leading-snug">
                              {p.title}
                            </span>
                            <FiExternalLink
                              className="shrink-0 mt-0.5 text-[#66FCF1]"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 pt-4 border-t border-[#45A29E]/20">
                      <p className="text-sm font-semibold text-white">
                        {lvl.concepts.topic}
                      </p>
                      <p className="text-xs text-[#C5C6C7]/80 mt-1 leading-relaxed">
                        {lvl.concepts.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <p className="text-center text-sm text-[#C5C6C7]/70">
              Select a week to see its problems.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default POTW;