import React from 'react'
import './Navbar.css'
import Toggel from '../Toggel/Toggel';
import { Link } from 'react-scroll';

function Navbar () {
  return (
   <div className="n-wrapper">
   <div className="n-left">
        <div className="n-name">SSY</div>
        <Toggel/>

   </div>
   <div className="n-right">
        <div className="n-list">
            <ul style={{listStyleType: 'none'}}>

                <Link spy={true} to='Navbar' smooth={true} activeClass='activeClass'><li>Home</li></Link>
                {/* <Link spy={true} to='About' smooth={true}><li>About</li></Link> */}
                <Link spy={true} to='Services' smooth={true}><li>About</li></Link>
                <Link spy={true} to='Certificates' smooth={true} ><li>Certificats</li></Link>
                <Link spy={true} to='Portfolio' smooth={true}><li>Project</li></Link>
                <Link spy={true} to='Experience' smooth={true}><li>Experience</li></Link>
            </ul>
        </div>
         <Link spy={true} to='Contact' smooth={true}>
        <button className="button n-button">Contact</button>
        </Link>
   </div>
   </div>
  )
}

export default Navbar;
