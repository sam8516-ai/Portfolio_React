import React, { useState, useEffect, useContext } from 'react'
import './Intro.css'
import Github from '../../img/github.png'
import LinkedIn from '../../img/linkedin.png'
import Instagram from '../../img/instagram.png'
import Vector2 from '../../img/Vector2.png'
import Vector1 from "../../img/Vector1.png"
import boy2 from '../../img/boy3.png'
import thumbup from '../../img/thumbup.png'
import Crown from '../../img/crown.png'
import glassesimoji from '../../img/glassesimoji.png'
import FloatingDiv from '../FloatingDiv/FloatingDiv'

import { themeContext } from '../../Context';

import { motion } from 'framer-motion';

const Intro = () => {

  const transition = {duration:2,type:'spring'};

  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;

  // State to track animation restart when returning to page
  const [animationKey, setAnimationKey] = useState(0);

  // Typewriter effect states
  const [displayText, setDisplayText] = useState('');
  const [currentPhase, setCurrentPhase] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  // Text phases to type sequentially
  // Phase 0: Name, Phase 1: Problem Solver, Phase 2: Data Analytics, Phase 3: Name (repeat)
  const textPhases = [
    { text: 'Sameer Saurabh Yadav', delay: 1500 },
    { text: 'Problem Solver', delay: 1300 },
    { text: 'Data Analytics', delay: 1200 },
    { text: 'Sameer Saurabh Yadav', delay: 0 }  // Final repeat of name
  ];

  // Check if animation is complete (showing final name)
  const isComplete = currentPhase >= textPhases.length - 1 && !isDeleting;

  // Reset all animation states
  const resetAnimations = () => {
    setDisplayText('');
    setCurrentPhase(0);
    setShowCursor(true);
    setIsDeleting(false);
    setAnimationKey(prev => prev + 1);
  };

  // Handle visibility change - restart animations when returning to page
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // User returned to the page, restart animations
        resetAnimations();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (currentPhase >= textPhases.length) return;

    const currentText = textPhases[currentPhase].text;
    const phaseDelay = textPhases[currentPhase].delay;
    
    if (!isDeleting) {
      // Typing phase
      let charIndex = 0;
      setDisplayText('');

      const typeInterval = setInterval(() => {
        if (charIndex <= currentText.length) {
          setDisplayText(currentText.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typeInterval);
          
          // If not last phase (which is the final name), start deleting after delay
          if (currentPhase < textPhases.length - 1) {
            setTimeout(() => {
              setIsDeleting(true);
            }, phaseDelay);
          }
          // If last phase (final name), keep it displayed
        }
      }, 80); // Typing speed

      return () => clearInterval(typeInterval);
    } else {
      // Deleting phase
      let charIndex = currentText.length;
      
      const deleteInterval = setInterval(() => {
        if (charIndex >= 0) {
          setDisplayText(currentText.slice(0, charIndex));
          charIndex--;
        } else {
          clearInterval(deleteInterval);
          setIsDeleting(false);
          setCurrentPhase(prev => prev + 1);
        }
      }, 40); // Deleting speed (faster than typing)

      return () => clearInterval(deleteInterval);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPhase, isDeleting]);

  // Blinking cursor effect - only blink when not complete
  useEffect(() => {
    if (isComplete) {
      setShowCursor(false);
      return;
    }

    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, [isComplete]);

  // Get current display text based on phase
  const getAnimatedText = () => {
    return displayText;
  };

  // Determine which class to apply based on phase
  const getPhaseClass = () => {
    if (currentPhase === 0 || currentPhase === textPhases.length - 1) return 'typed-name';
    if (currentPhase === 1) return 'typed-profession';
    return 'typed-multiple';
  };

  return (
    <div className='intro'>
      <div className="i-left">
        <div className="i-name">
            <span style={{color: darkMode ? 'white':''}}>Hy! I Am</span>
            <span className={`animated-text ${getPhaseClass()}`} style={{color: darkMode ? 'var(--orange)' : ''}}>
              {getAnimatedText()}
              {!isComplete && (
                <span className={`cursor ${showCursor ? 'visible' : 'hidden'}`} style={{color: darkMode ? 'var(--orange)' : 'var(--orange)'}}>|</span>
              )}
            </span>
            <span style={{color: darkMode ? '#ccc':''}}>A Front-End Developer and problem solver.
I craft modern, responsive web experiences and continuously explore data analytics to build impactful solutions. </span>
        </div>
        {/* <button className="button i-button">Hire me</button> */}
        <div className="i-icons">
            <a href="https://github.com/sam8516-ai">
            <img src={Github} alt="" />
            </a>
            <a href="https://www.linkedin.com/feed/">
             <img src={LinkedIn} alt="" />
            </a>
            <a href="https://www.instagram.com/_sameer8516?igsh=MXR4M2xoN2VwYnp3eA==">
            <img src={Instagram} alt="" />
            </a>
        </div>
      </div>
      <div className="i-right">
        <img src={Vector1} alt="" />
        <img src={Vector2} alt="" />
        <img src={boy2} alt="" />
        <motion.img
        key={`glasses-${animationKey}`}
        initial={{left:"-36%"}}
        whileInView={{left:"-24%"}}
        transition={transition}
        
        src={glassesimoji} alt="" />

        <motion.div 
        key={`crown1-${animationKey}`}
        initial={{top:"-4%",left:"100%"}}
        whileInView={{left:"68%"}}
        transition={transition}
        style={{top:"-4%",left:"68%"}}
        className='floating-div'
        >
            <FloatingDiv image={Crown} text1='DSA in' text2='C++'/>
        </motion.div>

        <motion.div 
        key={`thumbup-${animationKey}`}
        initial={{top:"50%",left:"100%"}}
        whileInView={{left:"68%"}}
        transition={transition}
        style={{top:"50%",left:"68%"}}
        className='floating-div'>
          <FloatingDiv image={thumbup} text1='Web' text2='Developer'/>
        </motion.div>

        <motion.div 
        key={`crown2-${animationKey}`}
        initial={{top:"45%",right:"100%"}}
        whileInView={{right:"80%"}}
        transition={transition}
        
        style={{top:"45%",right:"80%"}}
        className='floating-div'>
          <FloatingDiv image={Crown} text1='Data' text2='Analytic'/>
        </motion.div>
        {/* blur divs */}
        <div className="blur" style={{background: darkMode ? "rgb(100, 70, 120)":"rgb(238 210 255)"}}></div>
        <div className="blur" style={{
          background: darkMode ? "#1a5a6e":"#81dbedff",
          top:"11rem",
          width:"21rem",
          height:"11rem",
          left:"-9rem",
        }}>
        </div>
        <div className="blur" style={{
          background: darkMode ? "#a86a42":"#feb278ff",
          top:"30%",
          width:"21rem",
          height:"11rem",
          left:"56%",
        }}>
        </div>
      </div>
    </div>
  )
}

export default Intro;
