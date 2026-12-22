import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import aboutImage from "../assets/about.JPG"; // Correct path

// [EDIT] Heading text for the typewriter effect
const HEADING_TEXT = "Get to Know Us";

const About = () => {
  const headingRef = useRef(null);
  const [typedHeading, setTypedHeading] = useState("");
  const [typingRun, setTypingRun] = useState(0); // [EDIT] Increments on every re-entry to restart typing

  useEffect(() => {
    AOS.init({
      duration: 1200,       // Smooth fade-in transition
      once: false,          // Re-trigger animation on every scroll
      easing: "ease-in-out", 
      mirror: true,         // Animate when scrolling past elements
    });
  }, []);

  // [EDIT] Restart typewriter motion every time "Get to Know Us" re-enters view
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setTypedHeading(HEADING_TEXT);
      return;
    }

    const node = headingRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTypedHeading("");
          setTypingRun((count) => count + 1);
        } else {
          setTypedHeading("");
          setTypingRun(0);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typingRun === 0) return;

    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setTypedHeading(HEADING_TEXT.slice(0, index));
      if (index >= HEADING_TEXT.length) {
        clearInterval(interval);
      }
    }, 90);

    return () => clearInterval(interval);
  }, [typingRun]);

  return (
    <div section id="about" className="min-h-screen bg-[#0B0C10] text-white 
                    px-4 sm:px-6 md:px-12 lg:px-20 py-20 
                    font-sans overflow-hidden">
      {/* Intro Section: Text and Image */}
      <div
        className="max-w-5xl mx-auto mb-20 grid grid-cols-1 md:grid-cols-2 items-center gap-10"
      >
        {/* Text Column */}
        <div className="space-y-6">
          {/* [EDIT] Typewriter heading */}
          <h1
            ref={headingRef}
            aria-label={HEADING_TEXT}
            className="text-3xl sm:text-4xl md:text-5xl font-bold 
                       text-center md:text-right text-transparent 
                       bg-clip-text bg-gradient-to-l from-[#66FCF1] to-white
                       min-h-[1.2em]"
          >
            {typedHeading}
            <span
              aria-hidden="true"
              className="ml-1 text-[#66FCF1] animate-pulse"
            >
              _
            </span>
          </h1>
          {/* [EDIT] Updated description text */}
          <div
            data-aos="fade"
            data-aos-delay="400"
            className="text-base sm:text-lg text-center 
                       md:text-right text-white font-mono leading-relaxed 
                       border-r-0 md:border-r-4 md:pr-4 space-y-3"
          >
            <p>
              <span className="text-[#66FCF1]">{`>`}</span> Scholarships, hackathons, challenges &amp; mentorship programs.
            </p>
            <p>
              <span className="text-[#66FCF1]">{`>`}</span> Learn directly from seniors and their real-world experiences.
            </p>
            <p>
              <span className="text-[#66FCF1]">{`>`}</span> Fueling competitive coding across campus.
            </p>
          </div>
        </div>

        {/* Image Column */}
        <div
          data-aos="fade"
          data-aos-delay="600" // Adds a bit more delay for a seamless staggered effect
          className="relative w-full h-64 md:h-full mx-auto 
                     overflow-hidden rounded-[20px] shadow-[0_0_15px_#66FCF1]"
        >
          <img
            src={aboutImage}
            alt="About Us"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Glowing Content Blocks */}
      <div
        className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2"
        data-aos="fade"
      >
        <div className="bg-[#0B0C10] p-6 sm:p-8 rounded-2xl 
                        border border-[#66FCF1] shadow-[0_0_20px_#66FCF1] 
                        transition-shadow duration-300 hover:shadow-[0_0_30px_#66FCF1]">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#66FCF1] mb-4">
            Who We Are
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-white">
            Code Club is a college-wide initiative open to students from all disciplines,
            with the objective of enhancing coding proficiency and preparing you for
            internships, placements, and cracking great opportunities.
          </p>
        </div>

        <div className="bg-[#0B0C10] p-6 sm:p-8 rounded-2xl 
                        border border-[#66FCF1] shadow-[0_0_20px_#66FCF1] 
                        transition-shadow duration-300 hover:shadow-[0_0_30px_#66FCF1]">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#66FCF1] mb-4">
            What We Do
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-white">
            We offer a comprehensive platform for all coding-related endeavors — from
            learning and building projects to collaborating on ideas and preparing for the
            dynamic tech industry. We help you grow, build confidence, and chase your passion.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
