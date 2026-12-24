import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext.jsx'
import Item from '../Components/Item.jsx'
import Navbar from '../Components/Navbar.jsx'
import Footer from '../Components/Footer.jsx'

function ShopCategory(props) {
    const { all_products } = useContext(ShopContext);
    return(
        <div className='shop-category'>
            <Navbar />
            <h1>{props.heading}</h1>
            <div>
                {props.carousel}
            </div>
            <div className='shop-column'>
            {all_products.map((item, i)=> {
                if(props.category===item.category) {
                    return <Item key={i} id={item.id}  title={item.title} image={item.image} price={item.price} />
                } else {
                    return null;
                }
            })}
            </div>
            <div className='shop-category-footer'>
            <Footer />
            </div>
        </div>
        
    )
}

export default ShopCategory