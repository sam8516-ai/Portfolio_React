import React from 'react'
import './Work.css'
import Upwork from '../../img/Upwork.png'
import Fiverr from '../../img/fiverr.png'
import Amazon from '../../img/amazon.png'
import Shopify from '../../img/Shopify.png'
import Facebook from '../../img/Facebook.png'

import { themeContext } from '../../Context';
import { useContext } from 'react';

const Work = () => {
    const theme = useContext(themeContext);
    const darkMode = theme.state.darkMode;
  return (
    <div className='works' id='Work'>
        <div className="awesome">
                    <span style={{color: darkMode ? 'white':''}}>Work For All these</span>
                    <span>Brand & Clints</span>
                    <span>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, <br />
                      sed do eiusmod tempor incididunt ut labore et
                      <br />
                      dolore magna aliqua.
                      <br />
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident, veritatis? Dolores .
                      <br />
                      Id eligendi incidunt maiores quia expedita, optio quod voluptate eveniet quasi ratione, 
                    
                    </span>
                    <button className="button s-button">Hire Me</button>
                    <div className="blur s-blur1" style={{background: "#ABF1FF94"}}></div>
        </div>



        {/* right side */}
        <div className='w-right'>
        <div className="w-mainCircle">
            <div className="w-seeCircle">
                <img src={Upwork} alt="" />
            </div>
            <div className="w-seeCircle">
                <img src={Fiverr} alt="" />
            </div>
            <div className="w-seeCircle">
                <img src={Amazon} alt="" />
            </div>
            <div className="w-seeCircle">
                <img src={Shopify} alt="" />
            </div>
            <div className="w-seeCircle">
                <img src={Facebook} alt="" />
            </div>
        </div>
        {/* background circles */}
        <div className="w-backCircle blueCircle"></div>
        <div className="w-backCircle yellowCircle">
        </div>
        </div>
    </div>
    
  );
};

export default Work
