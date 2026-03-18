import React from 'react'
import './Footer.css'
import Wave from '../../img/wave2.png'


import Insta from '@iconscout/react-unicons/icons/uil-instagram';
import Linkdin from '@iconscout/react-unicons/icons/uil-linkedin';
import Github from '@iconscout/react-unicons/icons/uil-github';

const Footer = () => {
  return (
    <div className="footer">
      <img src={Wave} alt=""  style={{width: '100%'}} />
      <div className="f-content">
        <span>Made by Sameer Saurabh Yadav</span>
        {/* <div className="f-icon">
          <Insta color='White' size='3rem'/>
          <Linkdin color='White' size='3rem'/>
          <Github color='White' size='3rem'/>
        </div> */}
      </div>
    </div>
  )
}

export default Footer

