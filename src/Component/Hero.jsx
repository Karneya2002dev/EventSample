import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

function Hero() {
  const textRef = useRef(null);
  const fireworksRef = useRef(null);

  useEffect(() => {
    // Animate text letters one by one
    const letters = textRef.current.querySelectorAll("span");
    gsap.fromTo(
      letters,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 1,
        ease: "back.out(1.7)",
      }
    );

    // Fireworks effect
    const createFirework = () => {
      const container = fireworksRef.current;
      const burst = document.createElement("div");
      burst.className = "absolute w-2 h-2 bg-transparent";
      burst.style.left = `${Math.random() * 100}%`;
      burst.style.top = `${Math.random() * 100}%`;
      container.appendChild(burst);

      // Create particles for this firework
      for (let i = 0; i < 12; i++) {
        const particle = document.createElement("span");
        particle.className =
          "absolute w-2 h-2 rounded-full bg-yellow-400 shadow-md";
        burst.appendChild(particle);

        gsap.fromTo(
          particle,
          { x: 0, y: 0, opacity: 1, scale: 0.5 },
          {
            x: Math.cos((i / 12) * Math.PI * 2) * 100,
            y: Math.sin((i / 12) * Math.PI * 2) * 100,
            opacity: 0,
            scale: 0,
            duration: 1.2,
            ease: "power2.out",
          }
        );
      }

      // Remove burst after animation
      setTimeout(() => container.removeChild(burst), 1500);
    };

    // Loop fireworks randomly
    const interval = setInterval(createFirework, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative h-[800px] flex items-center justify-center bg-center bg-cover overflow-hidden"
      style={{
        backgroundImage:
          "url('https://www.eventsindustryforum.co.uk/images/articles/about_the_eif.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Fireworks container */}
      <div
        ref={fireworksRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      ></div>

      {/* Content */}
      <motion.div
        className="relative text-center text-white px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Animated Text */}
        <h1
          ref={textRef}
          className="text-6xl font-bold drop-shadow-lg flex justify-center flex-wrap"
        >
          {"Plan Perfect Celebrations".split("").map((char, i) => (
            <span key={i} className="inline-block mx-0.5">
              {char}
            </span>
          ))}
        </h1>

        {/* Buttons */}
        <motion.div
          className="mt-8 flex justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <button className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 transition text-white font-semibold shadow-lg">
            Explore Events
          </button>
          <button className="px-6 py-3 rounded-2xl bg-transparent border-2 border-white hover:bg-white hover:text-black transition font-semibold shadow-lg">
            Contact Us
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
