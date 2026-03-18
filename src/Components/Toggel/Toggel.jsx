import React from 'react'
import './Toggel.css'

import Sun from '@iconscout/react-unicons/icons/uil-sun'
import Moon from '@iconscout/react-unicons/icons/uil-moon'
import { themeContext } from '../../Context';
import { useContext } from 'react';

const Toggel = () => {

  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;

  const handleClick = () => {
    theme.dispatch({type: 'toggle'})
  }
  return (
   <div className="toggel" onClick={handleClick}>
         <Moon/>
         <Sun/>
         <div className="t-button"
         style={darkMode ? {left: '2px'}:{right:'2px'}}
         >
          
         </div>
   </div>
  )
}

export default Toggel
