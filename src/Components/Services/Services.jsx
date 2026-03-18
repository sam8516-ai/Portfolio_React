// this is about page................................
// ................................

import React from 'react'
import './Services.css'
import HeartEmoji from '../../img/heartemoji.png'
import Glasses from '../../img/glasses.png'
import Humble from '../../img/humble.png'
import Card from '../Card/card'
import Resume from './Resume.pdf'

import { themeContext } from '../../Context';
import { useContext } from 'react';
import { motion } from 'framer-motion';


const Services = () => {
  const transition = {duration:2,type:'spring'};

  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;
  return (
    <div className='services' id='Services'>
        {/* left side */}
        <div className="awesome">
            <span style={{color: darkMode ? 'white':''}}>About</span>
            <span>Me</span>
            <span>I’m a B.Tech 3rd year Computer Science & Engineering (AI) <br/>student at KIET Group of Institutions with <br/>a strong foundation in C++ (Data Structures & Algorithms).<br/> <br/>I have hands-on experience in frontend development<br/> (HTML, CSS, JavaScript, React) and am currently exploring<br/> Data Analytics to strengthen my analytical, <br/>and problem-solving skills.<br/><br/>
            Passionate about Data Analytics and problem solving, <br />I enjoy working on real-world challenges and continuously<br /> learning emerging technologies to build impactful solutions.


            </span>
            <a href={Resume} download>

              <button className="button s-button">Download CV</button>
            </a>
            <div className="blur s-blur1" style={{background: "#ABF1FF94"}}></div>
        </div>
        {/* right side */}
        <div className="cards">
                  
<motion.div
  initial={{ x: 300 }}
  whileInView={{ x: 50 }}
  transition={transition}
  style={{ left: "14rem" }}
>
  <Card
    emoji={HeartEmoji}
    heading={"DSA"}
    detail={"Solved more than 300 Data Structures and Algorithms (DSA) questions on LeetCode. "}
  />
</motion.div>

{/* 2nd Card - From Left */}
<motion.div
  initial={{ x: 70 }}
  whileInView={{ x: 100 }}
  transition={transition}
  style={{ top: "12rem", left: "-4rem" }}
>
  <Card
    emoji={Glasses}
    heading={"Developer"}
    detail={"Front-End Developer skilled in HTML, CSS, JavaScript, and React, focused on building responsive and dynamic web applications."}
  />
</motion.div>

{/* 3rd Card - From Right */}
<motion.div
  initial={{ x: 300 }}
  whileInView={{ x: 100 }}
  transition={transition}
  style={{ top: "19rem", left: "12rem" }}
>
  <Card
    emoji={Humble}
    heading={"Data Analyst"}
    detail={"Data Analyst skilled in analyzing data, identifying patterns, and generating meaningful insights for informed decision-making."}
  />
</motion.div>







                  <div className="blur s-blur2" style={{background: "var(--purple)"}}></div>
        </div>
      
    </div>
  )
}

export default Services
