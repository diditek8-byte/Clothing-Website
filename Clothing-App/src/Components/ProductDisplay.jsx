import Navbar from './Navbar.jsx'
function ProductDisplay(props) {
    const {product} = props;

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
                  <div>S</div>
                  <div>M</div>
                  <div>L</div>
                  <div>XL</div>
                  <div>XXL</div>
               </div>
             </div>
           </div>
        </div>
    )
}

export default ProductDisplay