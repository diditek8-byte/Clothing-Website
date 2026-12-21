import logo from '../assets/images/logo.jpg'
import { Link } from 'react-router-dom'
function Navbar(){

    return(
        <header>
            <nav>
             <Link to={"/"}><img src={logo} alt="logo" height={50} width={135} /></Link>
                <ul>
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