'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

export default function VideoIntro() {
  const [hasEntered, setHasEntered] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(true);
  
  const mainVideoRef = useRef(null);
  
  const contentRef = useRef(null);

  // GSAP text reveal after entering
  useEffect(() => {
    if (!hasEntered) return;
    const ctx = gsap.context(() => {
      gsap.from('.gsap-reveal', {
        y: 60,
        opacity: 0,
        duration: 1.4,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.3
      });
    }, contentRef);
    return () => ctx.revert();
  }, [hasEntered]);

  const handleEnter = () => {
  setHasEntered(true);
  mainVideoRef.current?.play().catch(() => {});
};

  // const handleEnter = () => {
  //   setHasEntered(true);
    
  //   // Start both videos
  //   mainVideoRef.current?.play().catch(() => {});
  //   bgVideoRef.current?.play().catch(() => {});
    
  //   // Start voice immediately
  //   const synth = window.speechSynthesis;
  //   synth.cancel();
    
  //   const utterance = new SpeechSynthesisUtterance(
  //     "Hello, I'm Sakshi Bobade — a Software Developer passionate about building modern web experiences, scalable applications, and impactful digital products. Welcome to my portfolio."
  //   );
    
  //   const voices = synth.getVoices();
  //   const preferredVoice = voices.find(v => 
  //     v.lang.includes('en-') && (v.name.includes('Female') || v.name.includes('Samantha') || v.name.includes('Google UK English Female'))
  //   ) || voices[0];
    
  //   if (preferredVoice) utterance.voice = preferredVoice;
  //   utterance.rate = 0.95;
  //   utterance.pitch = 1.05;
    
  //   setTimeout(() => synth.speak(utterance), 500);
  // };

  const handleSoundTap = () => {
    if (mainVideoRef.current) {
      mainVideoRef.current.muted = false;
      setIsMuted(false);
      setShowSoundHint(false);
    }
  };
  const togglePlay = () => {
  if (isPlaying) {
    mainVideoRef.current?.pause();
  } else {
    mainVideoRef.current?.play();
  }

  setIsPlaying(!isPlaying);
};

  // const togglePlay = () => {
  //   if (isPlaying) {
  //     mainVideoRef.current?.pause();
  //     bgVideoRef.current?.pause();
  //   } else {
  //     mainVideoRef.current?.play();
  //     bgVideoRef.current?.play();
  //   }
  //   setIsPlaying(!isPlaying);
  // };

  const toggleMute = () => {
    if (mainVideoRef.current) {
      mainVideoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
      if (!isMuted === false) setShowSoundHint(false);
    }
  };

  const videoSrc = '/assets/hero-video.mp4';

  return (
    <section className="video-hero">
      {/* ─── Entry Gate (needed for voice/audio) ─── */}
      {/* <AnimatePresence>
        {!hasEntered && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="entry-overlay"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="entry-content"
            >
              <p className="entry-eyebrow">Portfolio 2026</p>
              <h1 className="entry-title">SAKSHI BOBADE</h1>
              <p className="entry-subtitle">Freelancer & Engineering Student</p>
              <button className="entry-button" onClick={handleEnter}>
                <span className="entry-button-pulse"></span>
                Start
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence> */}


      {/* ─── Background Blurred Ambient Video ─── */}
      

      {/* ─── Main Foreground Video ─── */}
      <video
        ref={mainVideoRef}
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        className="video-hero__main"
      />

      {/* ─── Dark Overlay for text readability ─── */}
      <div className="video-hero__overlay"></div>

      {/* ─── Hero Text Content (Left Side) ─── */}
      
        <div className="hero-split">

  <div className="hero-left">
    

    <h1 className="video-hero__name">
      Sakshi Bobade
    </h1>

    <p className="video-hero__role">
      Freelancer • Engineering Student • Full Stack Developer
    </p>

    <div className="hero-about">
      <br></br>
      <h3>About Me</h3>

      <p>
        I'm a final-year Computer Engineering student with a
        strong academic record and a passion for building
        modern web applications.
      </p>

      <p>
        I have experience in Java, Data Structures &
        Algorithms, React.js, Next.js, Node.js and REST APIs.
      </p>

      <p>
        Through internships, freelance work and personal
        projects, I enjoy creating scalable and user-friendly
        digital solutions.
      </p>
    </div>

    <div className="hero-buttons">
      <a
        href="/resume/sakshi resume.pdf"
        target="_blank"
        className="resume-btn"
      >
        Download Resume
      </a>

      <a
        href="#projects"
        className="project-btn"
      >
        View Projects
      </a>
    </div>
  </div>

  <div className="hero-right">
    <video
      ref={mainVideoRef}
      src={videoSrc}
      autoPlay
      muted
      loop
      playsInline
      className="hero-video"
    />
  </div>

</div>
      

      {/* ─── Sound Hint ─── */}
      {hasEntered && showSoundHint && isMuted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="video-hero__sound-hint"
          onClick={handleSoundTap}
        >
          <span className="video-hero__sound-pulse"></span>
          <span>Tap for sound</span>
        </motion.div>
      )}

      {/* ─── Controls ─── */}
      {hasEntered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="video-hero__controls"
        >
          <button className="video-hero__ctrl-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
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
          <button className="video-hero__ctrl-btn" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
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
      )}

      {/* ─── Scroll Cue ─── */}
      {hasEntered && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 2.5 }}
          className="video-hero__scroll-cue"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          aria-label="Scroll to next section"
        >
          <span className="video-hero__scroll-label">Scroll</span>
          <span className="video-hero__scroll-line"></span>
        </motion.button>
      )}
    </section>
  );
}
