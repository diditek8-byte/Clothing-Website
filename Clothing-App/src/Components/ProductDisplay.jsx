import Navbar from './Navbar.jsx'
import { useState } from 'react';
import Footer from './Footer.jsx'

function ProductDisplay(props) {
    const {product} = props;

    const [size, setSize] = useState(null)

    return(
        <div className="product-display">
            <Navbar />
            <div className="product-display-img">
              <div className="product-side-img">
                <img src={product.image} />
              </div>
             <div className="product-img">
              <img src={product.image} />
             </div>
           </div>
           <div className="product-left">
             <div className="product-content">
               <h1>{product.title}</h1>
               <p>${product.price}</p>
             </div>
             <div className="short-description">
               Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit magnam quidem ipsum recusandae laboriosam, excepturi magni adipisci suscipit molestiae veritatis officiis commodi laborum tenetur animi ea corporis nulla ut ex.
             </div>
             <div className="product-size">
               <h3>Select Size</h3>
                <div className="size">
                  <button className={`size-button ${size === 'S' ? 'active' : ''}`} onClick={() => setSize('S')}>S</button>
                  <button className={`size-button ${size === 'M' ? 'active' : ''}`} onClick={() => setSize('M')}>M</button>
                  <button className={`size-button ${size === 'L' ? 'active' : ''}`} onClick={() => setSize('L')}>L</button>
                  <button className={`size-button ${size === 'XL' ? 'active' : ''}`} onClick={() => setSize('XL')}>XL</button>
                  <button className={`size-button ${size === 'XXL' ? 'active' : ''}`} onClick={() => setSize('XXL')}>XXL</button>
               </div>
             </div>
           </div>
           <div className='product-footer'>
           <Footer />
           </div>
        </div>
    )
}

export default ProductDisplay