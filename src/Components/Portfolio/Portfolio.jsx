import React from 'react'
import './Portfolio.css'
import{ Swiper, SwiperSlide } from 'swiper/react'
// import Sidebar from '../../img/sidebar.png'
// import Ecommerce from '../../img/ecommerce.png'
// import HOC from '../../img/hoc.png'
// import MusicApp from '../../img/musicapp.png'
import Bi from '../../img/PowerBi.jpg'
import chit from '../../img/chitChat.jpg'
import tic from '../../img/TicTacToe.jpg'
import spotify from '../../img/Spotify.jpg'
import 'swiper/css'

import { themeContext } from '../../Context';
import { useContext } from 'react';

const Portfolio = () => {
    const theme = useContext(themeContext); 
    const darkMode = theme.state.darkMode;
  return (
    <div className="portfolio" id='Portfolio'>

        {/* Heading */}
        <span style={{color: darkMode ? 'white':''}}>Recent Projects</span>
        <span>Portfolio</span>

        {/* slider */}
        <Swiper
        spaceBetween={-100}
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: -50 },
          1024: { slidesPerView: 3, spaceBetween: -100 },
        }}
        grabCursor={true}
        className='portfolio-slider'
        >
            <SwiperSlide>
                <img src={Bi} alt="" />    
            </SwiperSlide>
            <SwiperSlide>
                <img src={chit} alt="" />
            </SwiperSlide>
            <SwiperSlide>
                <img src={tic} alt="" />
            </SwiperSlide>
            <SwiperSlide>
                <img src={spotify} alt="" />
            </SwiperSlide>
        </Swiper>



    </div>
  )
}

export default Portfolio
