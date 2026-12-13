import logo from '../assets/images/logo.jpg'
import { Link } from 'react-router-dom'
function Navbar(){

    return(
        <header>
            <nav>
             <Link to={"/"}><img src={logo} alt="logo" height={50} width={135} /></Link>
                <ul>
                    <h1>Royal Threats Athletics</h1>
                    <Link to={"/men"}><li><a href="">Men</a></li></Link>
                    <Link to={"/women"}><li><a href="">Women</a></li></Link>
                    <Link to={"/shoes"}><li><a href="">Shoes</a></li></Link>
                    <Link to={"/shop"}><li><a>Shop All</a></li></Link>
                    <Link to={"/about"}><li><a>About</a></li></Link>
                </ul>
                
            </nav>
        </header>
    );
}

export default Navbar