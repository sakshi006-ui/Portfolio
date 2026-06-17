'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export default function VideoIntro() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(true);
  const videoRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-reveal', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.3
      });
    }, contentRef);
    return () => ctx.revert();
  }, []);

  const handleSoundTap = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      setIsMuted(false);
      setShowSoundHint(false);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current?.pause();
    } else {
      videoRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
      if (isMuted) setShowSoundHint(false);
    }
  };

  return (
    <section className="video-hero" id="home">
      {/* Split Layout: Left Text + Right Video */}
      <div className="hero-split" ref={contentRef}>

        {/* LEFT: Text Content */}
        <div className="hero-left">

          <h1 className="gsap-reveal hero-name">
            Sakshi<br />Bobade
          </h1>

          <p className="gsap-reveal hero-role">
            Freelancer • Engineering Student • Full Stack Developer
          </p>

          <div className="gsap-reveal hero-about">
            <h3>About Me</h3>
            <p>
              I&apos;m a final-year Computer Engineering student with a
              strong academic record and a passion for building
              modern web applications.
            </p>
            <p>
              I have experience in Java, Data Structures &amp;
              Algorithms, React.js, Next.js, Node.js and REST APIs.
            </p>
            <p>
              Through internships, freelance work and personal
              projects, I enjoy creating scalable and user-friendly
              digital solutions.
            </p>
          </div>

          <div className="gsap-reveal hero-buttons">
            <a href="/resume/sakshi resume.pdf" target="_blank" className="resume-btn">
              Download Resume
            </a>
            <a href="#projects" className="project-btn">
              View Projects
            </a>
          </div>
        </div>

        {/* RIGHT: Video */}
        <div className="hero-right">
          <video
            ref={videoRef}
            src="/assets/hero-video.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="hero-video"
          />
        </div>
      </div>

      {/* Sound Hint */}
      {showSoundHint && isMuted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="hero-sound-hint"
          onClick={handleSoundTap}
        >
          <span className="hero-sound-pulse"></span>
          <span>Tap for sound</span>
        </motion.div>
      )}

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="hero-controls"
      >
        <button className="hero-ctrl-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <rect x="2" y="1" width="4" height="12" rx="1" />
              <rect x="8" y="1" width="4" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <path d="M3 1l9 6-9 6V1z" />
            </svg>
          )}
        </button>
        <button className="hero-ctrl-btn" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
          {isMuted ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <path d="M2 5.5h2.5L8 3v10l-3.5-2.5H2V5.5z" fill="currentColor" stroke="none" />
              <line x1="10" y1="5" x2="14" y2="11" />
              <line x1="14" y1="5" x2="10" y2="11" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <path d="M2 5.5h2.5L8 3v10l-3.5-2.5H2V5.5z" fill="currentColor" stroke="none" />
              <path d="M10.5 5.5a4 4 0 010 5" />
              <path d="M12.5 3.5a7 7 0 010 9" />
            </svg>
          )}
        </button>
      </motion.div>

      {/* Scroll Cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 2 }}
        className="hero-scroll-cue"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        aria-label="Scroll to next section"
      >
        <span className="hero-scroll-label">Scroll</span>
        <span className="hero-scroll-line"></span>
      </motion.button>
    </section>
  );
}
