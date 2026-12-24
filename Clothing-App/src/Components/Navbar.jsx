import logo from '../assets/images/logo.jpg'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { faX } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'

function Navbar(){
    const [menuOpen, setMenuOpen] = useState(false)

    function handleMenuClick(){
        setMenuOpen(!menuOpen)
    }

    function isOpen(){
        setMenuOpen(true)
    }

    return(
        <header>
            <nav>
             <Link to={"/"}><img src={logo} alt="logo" height={50} width={135} className='logo'/></Link>
              <FontAwesomeIcon icon={faBars} className='bar-icon' onClick={isOpen} style={{opacity: menuOpen ? "0" : "100"}} />
                <ul className={`sidebar ${menuOpen ? "menuOpen": ""}`}>
                   
                    <FontAwesomeIcon onClick={handleMenuClick} style={{opacity: menuOpen ? "100" : "0"}} icon={faX} className='x-icon' />
                    <h1>Royal Threats Athletics</h1>
                    <Link to={"/men"}><li>Men</li></Link>
                    <Link to={"/women"}><li>Women</li></Link>
                    <Link to={"/shoes"}><li>Shoes</li></Link>
                    <Link to={"/shop"}><li>Shop</li></Link>
                    <Link to={"/about"}><li>About</li></Link>
                </ul>
            </nav>
        </header>
    );
}

export default Navbar